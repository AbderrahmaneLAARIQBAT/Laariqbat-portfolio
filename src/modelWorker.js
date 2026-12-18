// Abderrahmane's fine-tuned MiniLM contradiction detector, running for real
// in the visitor's browser. This worker is created only when someone clicks
// "Run the real model" — nothing here is downloaded on page load, and no
// text ever leaves the browser.
import { env, AutoTokenizer, AutoModelForSequenceClassification } from '@huggingface/transformers'

env.allowRemoteModels = false
env.allowLocalModels = true
env.localModelPath = import.meta.env.BASE_URL // model/ sits beside the site
// Self-hosted ONNX Runtime too, so the demo makes no third-party requests.
// GitHub Pages sends no COOP/COEP headers, so threaded WASM is unavailable.
env.backends.onnx.wasm.wasmPaths = `${import.meta.env.BASE_URL}ort/`
env.backends.onnx.wasm.numThreads = 1

let ready = null

function load() {
  if (!ready) {
    ready = (async () => {
      const progress_callback = (e) => {
        if (e?.status === 'progress' && e.total) {
          self.postMessage({
            type: 'progress',
            file: e.file,
            loaded: e.loaded,
            total: e.total,
            progress: e.progress,
          })
        }
      }
      const tokenizer = await AutoTokenizer.from_pretrained('model', { progress_callback })
      const model = await AutoModelForSequenceClassification.from_pretrained('model', {
        device: 'wasm',
        dtype: 'q8', // dist/model/onnx/model_quantized.onnx (verified mixed-precision export)
        progress_callback,
      })
      return { tokenizer, model }
    })()
    // A failed download should be retryable, not cached as a dead promise.
    ready.catch(() => { ready = null })
  }
  return ready
}

self.onmessage = async (event) => {
  const { source, generated, id } = event.data
  try {
    const { tokenizer, model } = await load()
    self.postMessage({ type: 'loaded', id })
    const inputs = await tokenizer(source, {
      text_pair: generated,
      truncation: true,
      max_length: 256, // exactly how it was trained
    })
    const { logits } = await model(inputs)
    const [nonContradiction, contradiction] = logits.data
    // Labels from the checkpoint: 0 = non_contradiction, 1 = contradiction.
    const p = 1 / (1 + Math.exp(nonContradiction - contradiction))
    self.postMessage({ type: 'result', id, p })
  } catch (err) {
    self.postMessage({ type: 'error', id, message: String(err?.message || err) })
  }
}
