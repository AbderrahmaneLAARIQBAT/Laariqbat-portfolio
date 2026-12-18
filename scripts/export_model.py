"""Export my fine-tuned MiniLM contradiction detector for the browser.

Used by GitHub Actions on every deploy, so no model binary lives in git:
the workflow downloads the public final checkpoint, this script turns it
into the Transformers.js layout under dist/model/.

    python scripts/export_model.py <final_model_dir> <output_dir>

Precision scheme matters here. Standard ONNX Runtime dynamic int8
quantization was tested and REJECTED: it flipped 4 of 24 verdicts.
What ships instead, verified against the PyTorch original
(mean |dp| 0.0041 over 24 pairs):
  - embeddings: int8, per-row scale, DequantizeLinear
  - other large weights: fp16 cast back to fp32
  - activations: fp32 throughout, so it runs on plain WASM
"""
import json
import os
import shutil
import sys
import tempfile

import numpy as np
import onnx
import torch
from onnx import TensorProto, helper, numpy_helper
from transformers import AutoModelForSequenceClassification, AutoTokenizer

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(f"{OUT}/onnx", exist_ok=True)

tok = AutoTokenizer.from_pretrained(SRC)
model = AutoModelForSequenceClassification.from_pretrained(SRC).eval()
print(model.config.architectures, model.config.id2label,
      round(sum(p.numel() for p in model.parameters()) / 1e6, 1), "M params")
assert model.config.id2label == {0: "non_contradiction", 1: "contradiction"}

# Pair input exactly like training: context [SEP] response, max_length 256.
enc = tok("The trial enrolled 240 patients in 2024.",
          "The trial enrolled 420 patients in 2024.",
          truncation=True, max_length=256, return_tensors="pt")
args = (enc["input_ids"], enc["attention_mask"], enc["token_type_ids"])


class Wrapper(torch.nn.Module):
    def __init__(self, m):
        super().__init__()
        self.m = m

    def forward(self, input_ids, attention_mask, token_type_ids):
        return self.m(input_ids=input_ids, attention_mask=attention_mask,
                      token_type_ids=token_type_ids).logits


with tempfile.TemporaryDirectory() as tmp:
    fp32 = f"{tmp}/model.onnx"
    with torch.no_grad():
        torch.onnx.export(
            Wrapper(model), args, fp32,
            input_names=["input_ids", "attention_mask", "token_type_ids"],
            output_names=["logits"],
            dynamic_axes={k: {0: "batch_size", 1: "sequence_length"}
                          for k in ["input_ids", "attention_mask", "token_type_ids"]}
                         | {"logits": {0: "batch_size"}},
            opset_version=14, dynamo=False)

    m = onnx.load(fp32)
    g = m.graph
    inits, nodes = [], []
    for init in list(g.initializer):
        a = numpy_helper.to_array(init)
        if a.dtype == np.float32 and a.ndim == 2 and a.size >= 50000 and "pooler" not in init.name:
            if "embeddings" in init.name:
                scale = np.abs(a).max(axis=1) / 127.0
                scale[scale == 0] = 1
                q = np.round(a / scale[:, None]).clip(-127, 127).astype(np.int8)
                inits += [numpy_helper.from_array(q, init.name + "_int8"),
                          numpy_helper.from_array(scale.astype(np.float32), init.name + "_scale")]
                nodes.append(helper.make_node(
                    "DequantizeLinear", [init.name + "_int8", init.name + "_scale"],
                    [init.name], axis=0))
            else:
                inits.append(numpy_helper.from_array(a.astype(np.float16), init.name + "_fp16"))
                nodes.append(helper.make_node(
                    "Cast", [init.name + "_fp16"], [init.name], to=TensorProto.FLOAT))
        else:
            inits.append(init)
    del g.initializer[:]
    g.initializer.extend(inits)
    old = list(g.node)
    del g.node[:]
    g.node.extend(nodes + old)
    # Transformers.js looks for this name when dtype is "q8".
    onnx.save(m, f"{OUT}/onnx/model_quantized.onnx")

for f in ["config.json", "tokenizer.json", "tokenizer_config.json"]:
    shutil.copy(f"{SRC}/{f}", f"{OUT}/{f}")

# The checkpoint's model_max_length is the transformers sentinel (1e30);
# training used 256, so state it and let the browser truncate sensibly.
cfg = json.load(open(f"{OUT}/tokenizer_config.json"))
cfg["model_max_length"] = 256
json.dump(cfg, open(f"{OUT}/tokenizer_config.json", "w"), indent=2)

print("browser model:", os.path.getsize(f"{OUT}/onnx/model_quantized.onnx"), "bytes")
