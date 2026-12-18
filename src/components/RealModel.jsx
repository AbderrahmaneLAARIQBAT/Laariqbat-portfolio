import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ShieldAlert, ShieldCheck, Cpu, Play, LoaderCircle, TriangleAlert, Lock, Languages, Gauge, MousePointerClick } from 'lucide-react'

// The real thing, beside the illustrative cases above: Abderrahmane's
// fine-tuned MiniLM, exported to ONNX and run entirely in the visitor's
// browser. The worker (and its ~56 MB model) loads only on the first click.

const PRESETS = [
  {
    name: 'Changed number',
    source: 'The trial enrolled 240 patients in 2024.',
    generated: 'The trial enrolled 420 patients in 2024.',
  },
  {
    name: 'Same fact, new words',
    source: 'The clinic opened in March 2023 and treats children.',
    generated: "The children's clinic has been open since March 2023.",
  },
  {
    name: 'Changed date',
    source: 'The conference will be held in Agadir from 10 to 12 June.',
    generated: 'The conference in Agadir runs from 20 to 22 June.',
  },
]

const NOTES = [
  {
    icon: MousePointerClick,
    title: 'First click downloads it',
    body: 'About 56 MB, once. Your browser keeps it cached, so every run after that starts fast. Nothing downloads until you ask.',
  },
  {
    icon: Lock,
    title: 'Private by design',
    body: 'The model runs entirely in your browser. What you type is never sent to a server — there is no server.',
  },
  {
    icon: Gauge,
    title: 'How to read the score',
    body: 'Close to 1 means contradiction. Close to 0 means the statement agrees with the source. Near the middle, the model is unsure.',
  },
  {
    icon: Languages,
    title: 'English, and it can be wrong',
    body: 'A research demo, not a judge. It is strong on changed numbers, dates and facts, weaker on subtle opposites — and it only reads English.',
  },
]

const field =
  'w-full resize-none rounded-2xl border border-cream/12 bg-ink/60 px-4 py-3.5 text-base leading-snug font-semibold text-cream placeholder:font-medium placeholder:text-smoke focus:border-flame focus:outline-none'

export default function RealModel() {
  const [source, setSource] = useState(PRESETS[0].source)
  const [generated, setGenerated] = useState(PRESETS[0].generated)
  const [status, setStatus] = useState('idle') // idle | loading | running | done | error
  const [percent, setPercent] = useState(null)
  const [result, setResult] = useState(null)
  const worker = useRef(null)
  const requestId = useRef(0)
  const reduce = useReducedMotion()

  const busy = status === 'loading' || status === 'running'
  const canRun = source.trim() && generated.trim() && !busy

  function run() {
    if (!canRun) return
    setResult(null)
    setPercent(null)
    setStatus(worker.current ? 'running' : 'loading')
    const id = ++requestId.current

    if (!worker.current) {
      worker.current = new Worker(new URL('../modelWorker.js', import.meta.url), { type: 'module' })
      worker.current.onmessage = (e) => {
        const m = e.data
        if (m.type === 'progress') {
          // Only the big model file is worth a progress bar.
          if (m.file?.endsWith('.onnx')) setPercent(Math.round(m.progress ?? (m.loaded / m.total) * 100))
          return
        }
        if (m.id !== requestId.current) return
        if (m.type === 'loaded') setStatus('running')
        if (m.type === 'result') { setResult(m.p); setStatus('done') }
        if (m.type === 'error') setStatus('error')
      }
      worker.current.onerror = () => { worker.current?.terminate(); worker.current = null; setStatus('error') }
    }
    worker.current.postMessage({ source: source.trim(), generated: generated.trim(), id })
  }

  const bad = result !== null && result >= 0.5
  const unsure = result !== null && result > 0.35 && result < 0.65

  return (
    <div className="card-line overflow-hidden rounded-[2rem] bg-ink/90 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)] backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream/10 px-5 py-4 sm:px-7">
        <p className="flex items-center gap-2.5 font-extrabold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-flame text-[#1a0900]"><Cpu className="h-4 w-4" aria-hidden /></span>
          Try your own
          <span className="rounded-full bg-flame px-3 py-1 text-[0.68rem] font-extrabold tracking-widest text-[#1a0900] uppercase">Real model</span>
        </p>
        <p className="label hidden text-smoke sm:inline">My fine-tuned MiniLM · in your browser</p>
      </div>

      <div className="grid gap-3 p-4 sm:p-5 lg:grid-cols-12">
        <div className="grid gap-3 lg:col-span-8">
          {/* How to run it, in three steps anyone can follow */}
          <ol className="grid gap-2 rounded-3xl bg-panel p-5 sm:grid-cols-3 sm:p-6">
            {[
              ['1', 'Type the source', 'The true text — a fact, a document line, anything to check against.'],
              ['2', 'Type the statement', 'What an AI (or anyone) claimed. Change a number and watch.'],
              ['3', 'Run the model', 'It compares the two and gives one honest score.'],
            ].map(([n, t, b]) => (
              <li key={n} className="flex gap-3">
                <span className="display text-3xl leading-none text-flame">{n}</span>
                <span>
                  <span className="block font-extrabold tracking-tight">{t}</span>
                  <span className="mt-1 block text-sm leading-relaxed font-medium text-cream/65">{b}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap items-center gap-1.5 px-1">
            <span className="label mr-1 text-smoke">Start with</span>
            {PRESETS.map((p) => (
              <button key={p.name} type="button" disabled={busy}
                onClick={() => { setSource(p.source); setGenerated(p.generated); setResult(null); setStatus('idle') }}
                className="cursor-pointer rounded-full bg-cream/8 px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-fog transition-all hover:bg-flame hover:text-[#1a0900] disabled:cursor-not-allowed disabled:opacity-50">
                {p.name}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block rounded-3xl bg-panel p-5">
              <span className="label mb-3 block text-ember">01 · Source — the truth</span>
              <textarea data-testid="real-source" className={field} rows={3} maxLength={600}
                value={source} onChange={(e) => setSource(e.target.value)}
                placeholder="The trial enrolled 240 patients in 2024." />
            </label>
            <label className="block rounded-3xl bg-panel p-5">
              <span className="label mb-3 block text-ember">02 · Statement to check</span>
              <textarea data-testid="real-generated" className={field} rows={3} maxLength={600}
                value={generated} onChange={(e) => setGenerated(e.target.value)}
                placeholder="The trial enrolled 420 patients in 2024." />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3 px-1">
            <button type="button" data-testid="real-run" onClick={run} disabled={!canRun}
              className="flex cursor-pointer items-center gap-2.5 rounded-full bg-flame px-7 py-3.5 font-extrabold tracking-tight text-[#1a0900] shadow-lg shadow-flame/30 transition-all hover:bg-gold disabled:cursor-not-allowed disabled:opacity-55">
              {busy
                ? <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden />
                : <Play className="h-5 w-5" aria-hidden />}
              {status === 'loading'
                ? `Downloading my model${percent !== null ? ` · ${percent}%` : '…'}`
                : status === 'running' ? 'Checking…' : result !== null ? 'Run it again' : 'Run the real model'}
            </button>
            <p className="text-sm font-semibold text-cream/60">
              {status === 'loading'
                ? 'First run only — about 56 MB, then it stays cached in your browser.'
                : 'First click downloads the model (about 56 MB, once). Nothing you type leaves your browser.'}
            </p>
          </div>

          {status === 'loading' && (
            <div className="mx-1 h-2.5 overflow-hidden rounded-full bg-cream/10" role="progressbar"
              aria-valuenow={percent ?? 0} aria-valuemin={0} aria-valuemax={100} aria-label="Model download">
              <div className="h-full rounded-full bg-flame transition-all duration-300" style={{ width: `${percent ?? 4}%` }} />
            </div>
          )}

          {status === 'error' && (
            <p data-testid="real-error" className="flex items-start gap-3 rounded-3xl bg-panel p-5 font-semibold text-cream/85">
              <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-flame" aria-hidden />
              The model could not load in this browser — a slow connection or an older device can do that.
              The three examples above still show exactly how it works, and you can try the button again.
            </p>
          )}

          {result !== null && status === 'done' && (
            <motion.div data-testid="real-result" data-p={result}
              initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={`rounded-3xl p-5 sm:p-6 ${bad ? 'fire-bg' : 'bg-cream text-ink'}`}>
              <p className={`label mb-3 ${bad ? 'text-cream/80' : 'text-ink/60'}`}>03 · My model says</p>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <p className="display flex items-center gap-2.5 text-[1.7rem] leading-none sm:text-4xl">
                  {bad ? <ShieldAlert className="h-8 w-8 shrink-0" aria-hidden /> : <ShieldCheck className="h-8 w-8 shrink-0" aria-hidden />}
                  {bad ? 'Contradiction' : 'Consistent'}
                </p>
                <p className="display text-4xl leading-none sm:text-5xl">{result.toFixed(3)}</p>
              </div>
              <div className={`mt-5 h-2.5 w-full overflow-hidden rounded-full ${bad ? 'bg-black/35' : 'bg-ink/15'}`} aria-hidden>
                <motion.div className={`h-full rounded-full ${bad ? 'bg-cream' : 'bg-wine'}`}
                  initial={{ width: reduce ? `${result * 100}%` : '0%' }} animate={{ width: `${result * 100}%` }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
              </div>
              <div className={`label mt-2 flex justify-between ${bad ? 'text-cream/70' : 'text-ink/50'}`}>
                <span>0 · Agrees</span><span>0.5 · Unsure</span><span>1 · Contradiction</span>
              </div>
              <p className={`mt-4 text-sm leading-relaxed font-semibold ${bad ? 'text-cream/90' : 'text-ink/75'}`}>
                {unsure
                  ? 'Near the middle — the model is genuinely unsure about this pair. That honesty is the point of showing the score.'
                  : bad
                    ? 'The statement fights its source. In a real system, this is where the guardrail stops the answer instead of publishing it.'
                    : 'The statement agrees with its source. This one can go through.'}
              </p>
            </motion.div>
          )}
        </div>

        {/* Run notes — part of the panel, not fine print */}
        <aside className="rounded-3xl bg-cream p-5 text-ink sm:p-6 lg:col-span-4">
          <p className="label text-wine">Before you run it</p>
          <h3 className="display mt-2 text-[1.65rem] leading-none">Notes for the run</h3>
          <ul className="mt-5 space-y-5">
            {NOTES.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-flame text-[#1a0900]">
                  <Icon className="h-4.5 w-4.5" aria-hidden />
                </span>
                <span>
                  <span className="block font-extrabold tracking-tight">{title}</span>
                  <span className="mt-1 block text-sm leading-relaxed font-semibold text-ink/70">{body}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-ink/12 pt-4 text-sm leading-relaxed font-semibold text-ink/70">
            This is the exact MiniLM I fine-tuned and defended — exported to ONNX, checked against the
            original, and running on your device. Try to fool it. I did, in the report.
          </p>
        </aside>
      </div>
    </div>
  )
}
