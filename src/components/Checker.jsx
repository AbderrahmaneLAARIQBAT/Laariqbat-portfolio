import { useState } from 'react'
import { m as motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ShieldAlert, ShieldCheck, ArrowRight, Zap } from 'lucide-react'

// The idea behind the flagship, made touchable. The sentences and the signal
// bar are illustrative — this is not live inference, and it says so.
const CASES = [
  {
    id: 'A',
    source: [['The trial enrolled '], ['240', 1], [' patients in 2024.']],
    generated: [['The trial enrolled '], ['420', 1], [' patients in 2024.']],
    verdict: 'Contradiction', bad: true, signal: 90,
    why: 'One number changed. Everything else reads perfectly — which is exactly why hallucinations survive a skim.',
  },
  {
    id: 'B',
    source: [['Revenue rose '], ['8%', 1], [' in the third quarter.']],
    generated: [['Revenue '], ['increased by eight percent', 1], [' in Q3.']],
    verdict: 'Consistent', bad: false, signal: 8,
    why: 'Different words, same claim. A guardrail has to understand meaning, not just match strings.',
  },
  {
    id: 'C',
    source: [['The treatment is '], ['not approved', 1], [' for children.']],
    generated: [['The treatment is '], ['approved', 1], [' for children.']],
    verdict: 'Contradiction', bad: true, signal: 96,
    why: 'Three letters — “not” — flip the meaning entirely. That is exactly the sentence a guardrail must never wave through.',
  },
]

const Sentence = ({ parts, bad }) => (
  <p className="text-xl leading-snug font-bold tracking-tight text-cream sm:text-2xl">
    “{parts.map(([t, hot], i) => hot
      ? <span key={i} className={bad
          ? 'rounded-md bg-flame px-1.5 py-0.5 text-[#1a0900] box-decoration-clone'
          : 'rounded-md bg-cream px-1.5 py-0.5 text-ink box-decoration-clone'}>{t}</span>
      : <span key={i}>{t}</span>)}”
  </p>
)

export default function Checker() {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  const c = CASES[i]
  return (
    <div className="card-line overflow-hidden rounded-[2rem] bg-ink/90 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)] backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream/10 px-5 py-4 sm:px-7">
        <p className="flex items-center gap-2.5 font-extrabold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-flame text-[#1a0900]"><Zap className="h-4 w-4" aria-hidden /></span>
          Try the idea yourself
          <span className="label hidden text-smoke sm:inline">· 3 cases</span>
        </p>
        <div className="flex rounded-full bg-cream/8 p-1" role="tablist" aria-label="Example statement pairs">
          {CASES.map((x, j) => (
            <button key={x.id} role="tab" aria-selected={i === j} onClick={() => setI(j)}
              className={`label cursor-pointer rounded-full px-4 py-2 transition-all ${i === j ? 'bg-flame text-[#1a0900] shadow-lg shadow-flame/30' : 'text-fog hover:text-cream'}`}>
              Case {x.id}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={c.id}
          initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? {} : { opacity: 0, y: -6 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-3 p-4 sm:p-5 lg:grid-cols-[1fr_auto_1fr_1.05fr] lg:items-stretch">
          <div className="flex flex-col justify-center rounded-3xl bg-panel p-5 sm:p-6">
            <p className="label mb-4 text-ember">01 · Source</p>
            <Sentence parts={c.source} bad={c.bad} />
          </div>
          <div className="hidden items-center lg:flex">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-flame text-[#1a0900] shadow-lg shadow-flame/40"><ArrowRight className="h-5 w-5" aria-hidden /></span>
          </div>
          <div className="flex flex-col justify-center rounded-3xl bg-panel p-5 sm:p-6">
            <p className="label mb-4 text-ember">02 · Generated</p>
            <Sentence parts={c.generated} bad={c.bad} />
          </div>
          <div className={`rounded-3xl p-5 sm:p-6 ${c.bad ? 'fire-bg' : 'bg-cream text-ink'}`}>
            <p className={`label mb-3 ${c.bad ? 'text-cream/80' : 'text-ink/60'}`}>03 · Verdict</p>
            <p className="display flex items-center gap-2.5 text-[1.7rem] leading-none sm:text-3xl">
              {c.bad ? <ShieldAlert className="h-7 w-7 shrink-0" aria-hidden /> : <ShieldCheck className="h-7 w-7 shrink-0" aria-hidden />}
              {c.verdict}
            </p>
            <div className={`mt-5 h-2.5 w-full overflow-hidden rounded-full ${c.bad ? 'bg-black/35' : 'bg-ink/15'}`} aria-hidden>
              <motion.div className={`h-full rounded-full ${c.bad ? 'bg-cream' : 'bg-wine'}`}
                initial={{ width: reduce ? `${c.signal}%` : '0%' }} animate={{ width: `${c.signal}%` }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.12 }} />
            </div>
            <p className={`mt-4 text-sm leading-relaxed font-medium ${c.bad ? 'text-cream/90' : 'text-ink/75'}`}>{c.why}</p>
          </div>
        </motion.div>
      </AnimatePresence>
      <p className="px-5 pb-5 font-mono text-[0.68rem] tracking-wide text-smoke sm:px-7">
        Illustrative pairs and signal — not live inference. It shows the job the guardrail does: compare the claim with its source, then give a verdict.
      </p>
    </div>
  )
}
