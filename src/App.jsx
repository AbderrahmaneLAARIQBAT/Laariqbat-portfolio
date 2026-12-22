import { useState, lazy, Suspense } from 'react'
import { m as motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight, ArrowDown, ArrowUp, ArrowRight, Download, Menu, X, MapPin, Sparkles,
  BrainCircuit, Bot, ScanEye, Database, Workflow, Bus, Leaf, Sprout, Braces, Cpu,
  GraduationCap, BadgeCheck, Github, Linkedin, Mail, Plus, Minus, Asterisk,
  FlaskConical, Gauge, Rocket, Layers, Wrench, Target, ShieldCheck, Briefcase,
} from 'lucide-react'
// Far below the fold: split out of the first-load bundle.
const Checker = lazy(() => import('./components/Checker.jsx'))
const RealModel = lazy(() => import('./components/RealModel.jsx'))
import { EMAIL, GITHUB, LINKEDIN, CV, PHOTO, projects, skills, education } from './data.js'

const EASE = [0.22, 1, 0.36, 1]
const WRAP = 'mx-auto w-full max-w-[1320px] px-5 sm:px-8'

function Reveal({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion()
  return (
    <motion.div className={className}
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.75, ease: EASE, delay }}>
      {children}
    </motion.div>
  )
}

function Pill({ children, className = '' }) {
  return <span className={`label inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/6 px-4 py-2 text-fog ${className}`}>{children}</span>
}

function SectionHead({ n, kicker, children, aside }) {
  return (
    <Reveal>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Pill><span className="h-2 w-2 rounded-full bg-flame" /> {n} · {kicker}</Pill>
          <h2 className="display mt-5 text-[clamp(2.7rem,6vw,5.2rem)] leading-[0.92]">{children}</h2>
        </div>
        {aside && <p className="max-w-xs leading-relaxed font-medium text-fog">{aside}</p>}
      </div>
    </Reveal>
  )
}

const NAV = [['Roles', '#roles'], ['Work', '#work'], ['Skills', '#skills'], ['Journey', '#journey']]

function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-3 rounded-full border border-cream/12 bg-ink/82 py-2.5 pr-2.5 pl-5 shadow-[0_20px_60px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl">
        <a href="#top" className="display text-[1.35rem] leading-none tracking-wide">
          A<span className="text-flame">.</span>Laariqbat<span className="text-flame">.</span>
        </a>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Sections">
          {NAV.map(([t, h]) => (
            <a key={h} href={h} className="rounded-full px-4 py-2 text-sm font-bold text-fog transition-colors hover:bg-cream/8 hover:text-cream">{t}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <span className="label mr-1 hidden items-center gap-2 text-fog xl:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-flame opacity-70" />
              <span className="h-2 w-2 rounded-full bg-flame" />
            </span>
            PFE · 5 Feb 2027
          </span>
          <a href={CV} className="hidden items-center gap-2 rounded-full border border-cream/20 px-4 py-2.5 text-sm font-extrabold transition-colors hover:border-flame hover:text-ember sm:inline-flex">
            <Download className="h-4 w-4" aria-hidden /> CV
          </a>
          <a href="#contact" className="hidden items-center gap-1.5 rounded-full bg-flame px-5 py-2.5 text-sm font-extrabold text-[#1a0900] shadow-lg shadow-flame/30 transition-transform hover:-translate-y-0.5 md:inline-flex">
            Let's talk <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
          <button className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-cream/8 md:hidden"
            onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mx-auto mt-2 max-w-[1320px] rounded-[1.8rem] border border-cream/12 bg-ink/95 p-4 backdrop-blur-xl md:hidden" aria-label="Sections">
          {[...NAV, ['Contact', '#contact']].map(([t, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)}
              className="display flex items-center justify-between border-b border-cream/8 py-3.5 text-3xl last:border-0">
              {t} <ArrowUpRight className="h-6 w-6 text-flame" aria-hidden />
            </a>
          ))}
          <a href={CV} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-flame px-5 py-3.5 font-extrabold text-[#1a0900]">
            <Download className="h-4 w-4" aria-hidden /> Download CV
          </a>
        </nav>
      )}
    </header>
  )
}

function PFERing() {
  return (
    <a href="#contact" aria-label="6-month PFE internship from 5 February 2027 — contact"
      className="group relative grid h-28 w-28 shrink-0 place-items-center rounded-full bg-flame text-[#1a0900] shadow-[0_18px_45px_-10px_rgb(255_106_0/0.65)] transition-transform hover:scale-105 sm:h-32 sm:w-32">
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
        <defs><path id="ring" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" /></defs>
        <text className="fill-[#1a0900]" style={{ fontSize: '8.6px', fontWeight: 800, letterSpacing: '1.6px', fontFamily: 'Archivo, sans-serif' }}>
          <textPath href="#ring">6-MONTH PFE • FEB 2027 • AGADIR •</textPath>
        </text>
      </svg>
      <ArrowDown className="h-7 w-7 transition-transform group-hover:translate-y-1" aria-hidden />
    </a>
  )
}

function Hero() {
  const reduce = useReducedMotion()
  // Visible from the first frame: the inline shell in index.html already
  // showed this hero, so fading in from opacity 0 would blank the screen
  // a second time. A short settle, no fade.
  const rise = (d) => reduce ? {} : {
    initial: { y: 14 }, animate: { y: 0 },
    transition: { duration: 0.55, ease: EASE, delay: d * 0.4 },
  }
  return (
    <section id="top" className="wine-glow relative overflow-hidden">
      <div className="dots absolute inset-0 opacity-60" aria-hidden />
      <div className={`${WRAP} relative pt-28 sm:pt-36`}>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="relative z-10 lg:col-span-7">
            <motion.div {...rise(0)} className="flex flex-wrap items-center gap-3">
              <span className="label inline-flex items-center gap-2 rounded-full bg-flame px-4 py-2 text-[#1a0900]">
                <span className="h-2 w-2 rounded-full bg-[#1a0900]" /> Open to a 6-month PFE
              </span>
              <Pill><MapPin className="h-3.5 w-3.5 text-ember" aria-hidden /> Agadir, Morocco</Pill>
            </motion.div>

            <motion.p {...rise(0.07)} className="mt-7 flex items-center gap-2 text-lg font-extrabold tracking-tight text-ember sm:text-xl">
              <Sparkles className="h-5 w-5" aria-hidden /> Hey, I'm Abderrahmane Laariqbat
            </motion.p>

            <motion.h1 {...rise(0.14)} className="display mt-3 text-[clamp(3.7rem,8vw,7.6rem)] leading-[0.88]">
              AI <span className="fire-text">Engineer</span><br />
              &amp; Data<br />
              <span className="outline-cream">Scientist</span>
            </motion.h1>

            <motion.p {...rise(0.24)} className="mt-7 max-w-[36rem] text-lg leading-relaxed font-medium text-fog">
              Data Science &amp; AI Master's student at Ibn Zohr University. I fine-tune
              transformers and build <strong className="font-extrabold text-cream">LLM systems,
              computer-vision apps and data pipelines</strong> — then ship the API, the
              pipeline and the dashboard around them, so a model becomes a product
              a team can actually use.
            </motion.p>

            <motion.div {...rise(0.32)} className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" className="group inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-flame px-7 py-4 sm:flex-none font-extrabold text-[#1a0900] shadow-[0_18px_45px_-12px_rgb(255_106_0/0.7)] transition-transform hover:-translate-y-0.5">
                See my work <ArrowDown className="h-5 w-5 transition-transform group-hover:translate-y-0.5" aria-hidden />
              </a>
              <a href={CV} className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-cream px-7 py-4 font-extrabold text-ink transition-transform hover:-translate-y-0.5 sm:flex-none">
                <Download className="h-5 w-5" aria-hidden /> Download CV
              </a>
              <div className="flex gap-2">
                {[[GITHUB, Github, 'GitHub'], [LINKEDIN, Linkedin, 'LinkedIn'], [`mailto:${EMAIL}`, Mail, 'Email']].map(([h, Icon, l]) => (
                  <a key={l} href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={l}
                    className="grid h-[3.4rem] w-[3.4rem] place-items-center rounded-full border border-cream/18 bg-cream/5 transition-all hover:-translate-y-0.5 hover:border-flame hover:text-ember">
                    <Icon className="h-5 w-5" aria-hidden />
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.dl {...rise(0.4)} className="mt-10 grid max-w-[38rem] grid-cols-3 divide-x divide-cream/12">
              {[
                ['Python', 'PyTorch · ML & deep learning'],
                ['LLM & RAG', 'Transformers · LangChain'],
                ['Kafka · Spark', 'Streaming · pipelines · APIs'],
              ].map(([v, l], i) => (
                <div key={l} className={i ? 'pl-4 sm:pl-6' : 'pr-4'}>
                  <dd className="display text-[1.35rem] leading-none text-cream sm:text-[2rem]">{v}</dd>
                  <dt className="mt-2 text-[0.72rem] leading-snug font-bold tracking-wide text-smoke uppercase">{l}</dt>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div {...rise(0.2)} className="relative mx-auto w-full max-w-[470px] lg:col-span-5">
            <div className="fire-bg absolute -top-8 -right-4 h-72 w-72 rounded-full opacity-90 blur-[2px] sm:h-96 sm:w-96" aria-hidden />
            <div className="absolute -bottom-10 -left-10 h-52 w-52 rounded-full bg-wine/70 blur-2xl" aria-hidden />
            <div className="relative rounded-t-[999px] rounded-b-[2.2rem] bg-gradient-to-b from-flame via-wine to-panel p-[3px] shadow-[0_50px_110px_-35px_rgb(0_0_0/0.95)]">
              <img src={PHOTO} alt="Abderrahmane Laariqbat, smiling, arms crossed" width="960" height="960" fetchPriority="high"
                className="aspect-[4/5] w-full rounded-t-[999px] rounded-b-[2rem] object-cover object-[50%_16%]" />
            </div>

            <div className="floaty card-line absolute top-[50%] -left-2 sm:top-[55%] rounded-2xl bg-ink/88 px-4 py-3 shadow-2xl backdrop-blur-md sm:-left-6 xl:-left-12">
              <p className="label flex items-center gap-1.5 text-ember"><BadgeCheck className="h-3.5 w-3.5" aria-hidden /> Core focus</p>
              <p className="display mt-1 text-3xl leading-none">LLM <span className="fire-text">&amp; NLP</span></p>
              <p className="mt-1 text-xs font-bold text-fog">Transformers · RAG · Guardrails</p>
            </div>

            <div className="floaty-late card-line absolute -right-1 bottom-[6%] rounded-2xl bg-cream px-4 py-3 text-ink shadow-2xl sm:bottom-[18%] sm:-right-5">
              <p className="label text-wine">Master's · Ibn Zohr</p>
              <p className="mt-1 text-sm font-extrabold tracking-tight">Data Science &amp; AI</p>
            </div>

            <div className="absolute -bottom-8 left-2 sm:-left-6"><PFERing /></div>
          </motion.div>
        </div>

        <motion.p {...rise(0.45)} aria-hidden
          className="display relative z-10 mt-16 text-center text-[clamp(3.9rem,13.6vw,12.8rem)] leading-[0.82] whitespace-nowrap sm:mt-20">
          Laari<span className="fire-text">q</span>bat
        </motion.p>

        <div className="relative z-10 mt-8 grid grid-cols-2 gap-3 pb-12 lg:grid-cols-4">
          {[['01', 'Transformers & NLP'], ['02', 'LLM systems & RAG'], ['03', 'Computer vision'], ['04', 'Data pipelines & MLOps']].map(([n, t]) => (
            <div key={n} className="card-line flex items-center gap-3.5 rounded-2xl bg-cream/4 px-5 py-4 backdrop-blur-sm">
              <span className="display text-2xl text-flame">{n}</span>
              <span className="leading-tight font-extrabold tracking-tight">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const words = ['Transformers', 'MiniLM', 'LLMs', 'RAG', 'LangChain', 'PyTorch', 'Kafka', 'PySpark', 'FastAPI', 'Docker', 'OpenCV', 'XGBoost', 'Airflow', 'PostgreSQL']
  const row = [...words, ...words]
  return (
    <div className="overflow-hidden py-4"><div className="relative -mx-4 -rotate-1 overflow-hidden border-y-4 border-ink bg-flame py-3.5 shadow-[0_25px_60px_-25px_rgb(255_106_0/0.55)]" aria-hidden>
      <div className="marquee-track flex w-max items-center gap-7 pr-7">
        {row.map((w, i) => (
          <span key={i} className="display flex items-center gap-7 text-2xl whitespace-nowrap text-[#1a0900]">
            {w} <Asterisk className="h-6 w-6" />
          </span>
        ))}
      </div>
    </div></div>
  )
}

const SERVICES = [
  {
    icon: Bot, title: 'LLM & NLP systems',
    body: 'Fine-tuning transformers, RAG and LangChain applications — with a guardrail mindset: a model that can contradict its source needs something watching it. My MiniLM contradiction detector is exactly that something.',
    tags: ['Transformers', 'MiniLM', 'RAG', 'LangChain', 'spaCy', 'Agentic AI'],
  },
  {
    icon: BrainCircuit, title: 'Machine & deep learning',
    body: 'Training, tuning and packaging models for real use — feature engineering, cross-validation, deep learning in PyTorch, XGBoost pipelines, and an ML library written from scratch to know what the frameworks do underneath.',
    tags: ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'Cross-validation'],
  },
  {
    icon: ScanEye, title: 'Computer vision',
    body: 'Classification and segmentation that ends in front of a user, not in a notebook — CNN and ResNet plant-disease detection from a single leaf photo, served as a real-time Streamlit app.',
    tags: ['OpenCV', 'ResNet', 'YOLO', 'U-Net', 'Faster R-CNN'],
  },
  {
    icon: Workflow, title: 'Data engineering & MLOps',
    body: 'The unglamorous half where trust is kept: Kafka streams with checkpointing, Spark processing, FastAPI endpoints, Docker, audit logs, dashboards. A model nobody can call is just a file.',
    tags: ['Kafka', 'PySpark', 'Airflow', 'FastAPI', 'Docker', 'PostgreSQL'],
  },
]

function WhatIDo() {
  const [open, setOpen] = useState(0)
  return (
    <section className="relative">
      <div className={`${WRAP} py-20 sm:py-24`}>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Pill><span className="h-2 w-2 rounded-full bg-flame" /> What I do</Pill>
              <h2 className="display mt-5 text-[clamp(2.7rem,5.4vw,4.8rem)] leading-[0.92]">
                Models are<br />half the job<br />
                <span className="fire-text">I build both halves</span>
              </h2>
              <p className="mt-6 max-w-md leading-relaxed font-medium text-fog">
                Final-year Data Science &amp; AI Master's student in Agadir, looking for a{' '}
                <strong className="font-extrabold text-cream">6-month PFE internship from 5 February 2027</strong>{' '}
                in applied AI, ML engineering or data science — with a university
                internship agreement — ready to build, learn fast and own a real piece of the product.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-8">
              <div className="card-line flex items-center gap-5 rounded-[1.8rem] bg-panel p-4 pr-6">
                <img src={PHOTO} alt="" width="960" height="960"
                  className="h-24 w-24 shrink-0 rounded-[1.3rem] object-cover object-[50%_14%] sm:h-28 sm:w-28" />
                <div>
                  <p className="label text-ember">Currently</p>
                  <p className="mt-1.5 leading-snug font-extrabold tracking-tight">
                    Master, Excellence in Data Science &amp; AI
                  </p>
                  <p className="mt-1 text-sm font-medium text-fog">Ibn Zohr University · Agadir · Arabic · English · French</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            {SERVICES.map((s, i) => {
              const active = open === i
              return (
                <Reveal key={s.title} delay={i * 0.06} className="mb-3">
                  <div className={`overflow-hidden rounded-[1.8rem] transition-colors duration-300 ${active ? 'fire-bg shadow-[0_30px_70px_-25px_rgb(255_106_0/0.55)]' : 'card-line bg-panel'}`}>
                    <button onClick={() => setOpen(active ? -1 : i)} aria-expanded={active}
                      className="flex w-full cursor-pointer items-center gap-4 px-5 py-5 text-left sm:gap-5 sm:px-7">
                      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${active ? 'bg-ink text-flame' : 'bg-flame/15 text-flame'}`}>
                        <s.icon className="h-6 w-6" aria-hidden />
                      </span>
                      <span className="display flex-1 text-[1.55rem] leading-none sm:text-3xl">{s.title}</span>
                      <span className={`display hidden text-xl sm:block ${active ? 'text-cream/70' : 'text-smoke'}`}>0{i + 1}</span>
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${active ? 'bg-cream text-ink' : 'bg-cream/8'}`}>
                        {active ? <Minus className="h-5 w-5" aria-hidden /> : <Plus className="h-5 w-5" aria-hidden />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {active && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.42, ease: EASE }} className="overflow-hidden">
                          <div className="px-5 pb-7 sm:px-7 sm:pl-[6.5rem]">
                            <p className="max-w-xl leading-relaxed font-semibold text-cream/92">{s.body}</p>
                            <div className="mt-5 flex flex-wrap gap-2">
                              {s.tags.map((t) => (
                                <span key={t} className="rounded-full bg-ink/55 px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-cream">{t}</span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

const ROLES = [
  {
    icon: Rocket, title: 'Applied AI Engineer',
    body: 'Turn a model into a product people can use: the AI feature, the API around it, the interface, the deployment — and the fixes when real users meet it.',
    builds: 'AI features · APIs · dashboards',
    tags: ['Python', 'LLMs', 'FastAPI', 'Docker', 'REST APIs'],
  },
  {
    icon: BrainCircuit, title: 'Machine Learning Engineer',
    body: 'Train, tune, package and deploy models: data preparation, feature engineering, training pipelines, model serialization and serving.',
    builds: 'Training pipelines · model serving',
    tags: ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'Docker'],
  },
  {
    icon: Bot, title: 'NLP / LLM Engineer',
    body: 'Fine-tune transformers and build language systems: RAG, LangChain applications, text classification, CV parsing — plus guardrails that check what the model says.',
    builds: 'RAG · guardrails · text systems',
    tags: ['Transformers', 'LangChain', 'spaCy', 'NLTK', 'Agentic AI'],
  },
  {
    icon: FlaskConical, title: 'Data Scientist',
    body: 'Explore the data, ask the right question, engineer the features, build the model and explain what it found in language a team can act on.',
    builds: 'Analysis · prediction · reporting',
    tags: ['Pandas', 'NumPy', 'SQL', 'Statistics', 'Time series'],
  },
  {
    icon: ScanEye, title: 'Computer Vision Engineer',
    body: 'Build systems that see: image classification, detection and segmentation, then real-time inference in an app instead of a notebook.',
    builds: 'Classification · segmentation · apps',
    tags: ['OpenCV', 'ResNet', 'YOLO', 'U-Net', 'Streamlit'],
  },
  {
    icon: Database, title: 'Data Engineer',
    body: 'Move and shape the data everything else stands on: streaming ingestion, Spark processing, orchestration, storage and SQL analytics.',
    builds: 'Streams · pipelines · orchestration',
    tags: ['Kafka', 'PySpark', 'Airflow', 'Hadoop', 'PostgreSQL'],
  },
]

function Roles() {
  return (
    <section id="roles" className="scroll-mt-24">
      <div className={`${WRAP} pb-20 sm:pb-24`}>
        <SectionHead n="01" kicker="Posts I can hold"
          aside="Final-year Master's student, joining as a PFE intern or junior engineer — honest about the level, clear about the work I can already do in each post.">
          Roles I'm<br /><span className="fire-text">ready for</span>
        </SectionHead>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 0.07}>
              <article className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] p-6 transition-all duration-300 hover:-translate-y-1.5 sm:p-7 ${i === 0
                ? 'fire-bg shadow-[0_40px_90px_-35px_rgb(255_106_0/0.6)]'
                : 'card-line bg-panel hover:border-flame/55 hover:shadow-[0_35px_80px_-35px_rgb(255_106_0/0.4)]'}`}>
                <div className="flex items-center justify-between">
                  <span className={`grid h-13 w-13 place-items-center rounded-2xl shadow-lg transition-transform group-hover:-rotate-6 ${i === 0 ? 'bg-ink text-flame' : 'bg-flame text-[#1a0900] shadow-flame/30'}`}>
                    <r.icon className="h-6.5 w-6.5" aria-hidden />
                  </span>
                  <span className={`display text-xl ${i === 0 ? 'text-cream/70' : 'text-smoke'}`}>0{i + 1}</span>
                </div>
                <h3 className="display mt-5 text-[1.8rem] leading-[1.02]">{r.title}</h3>
                <p className={`label mt-3 ${i === 0 ? 'text-cream/85' : 'text-ember'}`}>{r.builds}</p>
                <p className={`mt-3.5 leading-relaxed font-medium ${i === 0 ? 'text-cream/92' : 'text-fog'}`}>{r.body}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                  {r.tags.map((t) => (
                    <span key={t} className={`rounded-full px-3 py-1.5 text-[0.74rem] font-extrabold tracking-wide ${i === 0 ? 'bg-ink/55 text-cream' : 'bg-cream/7 text-sand'}`}>{t}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="card-line mt-4 flex flex-col items-start gap-4 rounded-[2rem] bg-panel p-6 sm:flex-row sm:items-center sm:p-7">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-cream text-ink">
              <Briefcase className="h-6 w-6" aria-hidden />
            </span>
            <p className="leading-relaxed font-medium text-fog">
              <strong className="font-extrabold text-cream">One profile, the whole chain:</strong>{' '}
              data in, model trained, API served, dashboard opened. In a small team that
              means fewer hand-offs — and someone who understands what breaks, and where.
            </p>
            <a href="#contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-flame px-6 py-3.5 font-extrabold text-[#1a0900] transition-transform hover:-translate-y-0.5">
              Hire the PFE <ArrowUpRight className="h-4.5 w-4.5" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const SOLUTIONS = [
  [Bot, 'An assistant that knows your documents', 'Ask questions in plain language and get answers from your own files — with a guardrail checking the answer against the source.', 'RAG · LangChain · guardrails'],
  [Briefcase, 'CV and document matching', 'Documents read automatically, understood, and matched to the right offer or file — no more sorting PDFs by hand.', 'Parsing · NLP · matching'],
  [ScanEye, 'Vision inspection', 'A photo goes in, a clear verdict comes out: disease on a leaf, a defect on a product, an object in an image.', 'OpenCV · ResNet · YOLO'],
  [Gauge, 'Forecasting and prediction', 'Yield, demand, risk — models built from your history and served through a clean API your team can call.', 'XGBoost · time series · FastAPI'],
  [Workflow, 'Real-time data pipelines', 'Events streamed, cleaned and processed as they happen, ready for alerts and SQL analytics.', 'Kafka · Spark · Airflow'],
  [Layers, 'APIs and dashboards', 'The part people actually touch: secure endpoints, accounts and roles, live notifications, a dashboard that makes sense.', 'FastAPI · PostgreSQL · Docker'],
]

function Solutions() {
  return (
    <section id="build" className="scroll-mt-24">
      <div className={`${WRAP} pb-20 sm:pb-24`}>
        <SectionHead n="02" kicker="For a company or a client"
          aside="Plain language, real systems. Every one of these comes from a project I have actually built — the proof is further down the page.">
          What I can<br /><span className="fire-text">build for you</span>
        </SectionHead>
        <div className="mt-12 grid gap-3 md:grid-cols-2">
          {SOLUTIONS.map(([Icon, t, b, tags], i) => (
            <Reveal key={t} delay={(i % 2) * 0.06}>
              <div className="card-line group flex h-full gap-5 rounded-[1.8rem] bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-flame/55 sm:p-7">
                <span className={`grid h-13 w-13 shrink-0 place-items-center rounded-2xl shadow-lg transition-transform group-hover:-rotate-6 ${i % 2 ? 'bg-cream text-ink' : 'bg-flame text-[#1a0900] shadow-flame/30'}`}>
                  <Icon className="h-6.5 w-6.5" aria-hidden />
                </span>
                <div>
                  <h3 className="display text-[1.55rem] leading-[1.05]">{t}</h3>
                  <p className="mt-2.5 leading-relaxed font-medium text-fog">{b}</p>
                  <p className="label mt-3.5 text-ember">{tags}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Flagship() {
  const steps = [
    ['01', 'Source', 'The trusted text — a document, a record, the passage the answer must stay faithful to.'],
    ['02', 'Generated', 'What the language model actually said, fluent and confident whether it is right or not.'],
    ['03', 'MiniLM check', 'A fine-tuned transformer reads both together and compares the meaning, not just the words.'],
    ['04', 'Verdict', 'Consistent, or contradiction — flagged before the sentence ever reaches a user.'],
  ]
  return (
    <section id="flagship" className="scroll-mt-24">
      <div className={`${WRAP} pb-20 sm:pb-24`}>
        <Reveal>
          <div className="fire-bg relative overflow-hidden rounded-[2.6rem] p-5 shadow-[0_60px_130px_-45px_rgb(168_30_18/0.8)] sm:p-10 lg:p-12">
            <div className="dots absolute inset-0 opacity-40" aria-hidden />
            <p aria-hidden className="display pointer-events-none absolute -top-4 right-2 hidden text-[9rem] leading-none text-cream/10 select-none sm:block sm:text-[12rem]">LLM</p>
            <div className="relative">
              <div className="flex flex-wrap items-center gap-3">
                <span className="label rounded-full bg-ink px-4 py-2 text-gold">Flagship · Defended Dec 2026</span>
                <span className="label rounded-full border border-cream/35 px-4 py-2 text-cream">PyTorch · Transformers · MiniLM</span>
              </div>
              <h2 className="display mt-7 max-w-4xl text-[clamp(2.9rem,6.6vw,6rem)] leading-[0.9]">
                I build guardrails<br />for LLMs
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed font-semibold text-cream/90">
                <strong className="font-extrabold text-cream">Detection of Hallucinations by Contradiction</strong> — my part of a team
                project supervised by Pr. Anass Garbaz: fine-tuning MiniLM, a model based on
                knowledge distillation, to decide whether a generated statement betrays its source.
              </p>

              <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map(([n, t, b], i) => (
                  <div key={n} className="relative rounded-[1.6rem] bg-ink/72 p-5 backdrop-blur-sm sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className="display text-2xl text-gold">{n}</span>
                      {i === 3
                        ? <ShieldCheck className="h-6 w-6 text-flame" aria-hidden />
                        : <ArrowRight className="h-5 w-5 text-cream/40" aria-hidden />}
                    </div>
                    <h3 className="display mt-4 text-[1.65rem] leading-none">{t}</h3>
                    <p className="mt-3 text-sm leading-relaxed font-medium text-cream/80">{b}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 grid gap-3 lg:grid-cols-12">
                <div className="rounded-[1.6rem] bg-ink/72 p-6 backdrop-blur-sm sm:p-7 lg:col-span-7">
                  <p className="label text-gold">My part · How I built it</p>
                  <ul className="mt-5 space-y-3">
                    {[
                      'Fine-tuned MiniLM for binary contradiction detection — source and statement in, one clear verdict out.',
                      'Compared fine-tuning strategies and learning rates, and chose the configuration systematically.',
                      'Studied where the model fails, and the trade-off of a small distilled model against a larger baseline.',
                      'Presented and defended the work — the architecture, the choices, and what I would improve next.',
                    ].map((t) => (
                      <li key={t} className="flex gap-3 leading-relaxed font-medium text-cream/88">
                        <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-flame" aria-hidden /> {t}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-sm font-medium text-cream/55">
                    Tested on statements it had never seen: F1 0.881, ahead of a larger
                    DeBERTa baseline at 0.863.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {['PyTorch', 'Transformers', 'MiniLM', 'Fine-tuning', 'NLP', 'Python'].map((t) => (
                      <span key={t} className="rounded-full bg-cream/10 px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-cream">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="grid gap-3 lg:col-span-5">
                  {[
                    ['The problem', 'A language model can contradict its own source and still sound fluent, confident and completely plausible. In a medical, legal or financial system, that sentence is not a quirk — it is the failure mode.'],
                    ['The function', 'A small, fast checker that sits between the model and the user: every generated statement is compared with its source, and contradictions are flagged instead of published.'],
                  ].map(([t, b]) => (
                    <div key={t} className="rounded-[1.6rem] bg-cream p-6 text-ink sm:p-7">
                      <p className="label text-wine">{t}</p>
                      <p className="mt-3 leading-relaxed font-semibold text-ink/80">{b}</p>
                    </div>
                  ))}
                </div>
              </div>

              <Suspense fallback={<div className="mt-3 min-h-[28rem] rounded-[1.6rem] bg-ink/30" aria-hidden />}>
                <div className="mt-3"><Checker /></div>
                <div className="mt-3"><RealModel /></div>
              </Suspense>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const PROJECT_ICONS = { 'Intern AI Platform': Bot, 'Real-Time Bus Tracker': Bus, 'Plant Disease Detection': Leaf, AgriSmart: Sprout, 'DeepKit-ml': Braces }

function FlowChips({ steps }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5" aria-hidden>
      {steps.map((s, i) => (
        <span key={s} className="flex items-center gap-1.5">
          <span className={`rounded-full px-3 py-1.5 text-xs font-extrabold tracking-wide ${i === steps.length - 1 ? 'bg-flame text-[#1a0900]' : 'bg-cream/8 text-fog'}`}>{s}</span>
          {i < steps.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-flame" />}
        </span>
      ))}
    </div>
  )
}

function Work() {
  return (
    <section id="work" className="scroll-mt-24">
      <div className={`${WRAP} pb-20 sm:pb-24`}>
        <SectionHead n="03" kicker="Selected work"
          aside="Systems, not notebooks. Every project ends in an API, an app, a stream or a dashboard someone can actually open.">
          Work that <span className="fire-text">ships</span>
        </SectionHead>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {projects.map((p, i) => {
            const Icon = PROJECT_ICONS[p.title] || Cpu
            return (
              <Reveal key={p.title} delay={(i % 2) * 0.07} className={p.wide ? 'md:col-span-2' : ''}>
                <article className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] p-6 transition-all duration-300 hover:-translate-y-1.5 sm:p-8 ${p.wide
                  ? 'border border-flame/35 bg-gradient-to-br from-burgundy via-panel to-panel shadow-[0_40px_90px_-40px_rgb(122_20_40/0.9)]'
                  : 'card-line bg-panel hover:border-flame/50 hover:shadow-[0_35px_80px_-35px_rgb(255_106_0/0.45)]'}`}>
                  <div className="relative flex items-start justify-between gap-5">
                    <div className="flex items-center gap-3.5">
                      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-flame text-[#1a0900] shadow-lg shadow-flame/30 transition-transform group-hover:-rotate-6">
                        <Icon className="h-7 w-7" aria-hidden />
                      </span>
                      <p className="label text-ember">{p.n}{p.year && ` · ${p.year}`}</p>
                    </div>
                    <span className="label hidden shrink-0 rounded-full border border-flame/45 px-3.5 py-2 text-ember sm:inline-flex">What it does</span>
                  </div>

                  <h3 className={`display relative mt-6 leading-[0.95] ${p.wide ? 'text-4xl sm:text-6xl' : 'text-[2rem] sm:text-4xl'}`}>{p.title}</h3>
                  <p className="relative mt-2.5 font-extrabold tracking-tight text-ember">{p.sub}</p>
                  <div className="relative mt-4 flex flex-wrap gap-1.5">
                    {p.does.map((d) => (
                      <span key={d} className="rounded-full bg-flame px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-[#1a0900]">{d}</span>
                    ))}
                  </div>

                  {p.specs ? (
                    <div className="relative mt-5 grid gap-8 lg:grid-cols-12">
                      <div className="lg:col-span-7">
                        <p className="leading-relaxed font-medium text-fog">{p.body}</p>
                        {p.note && <p className="mt-3 text-sm font-medium text-smoke">{p.note}</p>}
                        <div className="mt-7"><FlowChips steps={p.flow} /></div>
                      </div>
                      <dl className="grid content-start gap-2 lg:col-span-5">
                        {p.specs.map(([k, v]) => (
                          <div key={k} className="flex items-center justify-between gap-5 rounded-2xl bg-ink/55 px-4.5 py-3">
                            <dt className="label text-ember">{k}</dt>
                            <dd className="text-right text-sm font-bold">{v}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ) : (
                    <>
                      <p className="relative mt-4 leading-relaxed font-medium text-fog">{p.body}</p>
                      {p.note && <p className="relative mt-3 text-sm font-medium text-smoke">{p.note}</p>}
                      <div className="relative mt-auto pt-8"><FlowChips steps={p.flow} /></div>
                    </>
                  )}

                  <div className="relative flex flex-wrap items-center justify-between gap-4 pt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.map((t) => (
                        <span key={t} className="rounded-full border border-cream/12 px-3 py-1.5 text-[0.72rem] font-extrabold tracking-wide text-fog">{t}</span>
                      ))}
                    </div>
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noreferrer" aria-label={`${p.title} on GitHub`}
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-sm font-extrabold text-ink transition-all hover:bg-flame hover:text-[#1a0900]">
                        <Github className="h-4 w-4" aria-hidden /> Code <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal>
          <div className="mt-4 flex flex-col gap-5 rounded-[2rem] border-2 border-dashed border-flame/50 bg-flame/6 p-6 sm:flex-row sm:items-center sm:p-8">
            <span className="label inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-flame px-4 py-2.5 text-[#1a0900] sm:self-center">
              <span className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-[#1a0900] opacity-60" />
                <span className="h-2 w-2 rounded-full bg-[#1a0900]" />
              </span>
              Completed
            </span>
            <p className="leading-relaxed font-medium text-fog">
              <strong className="display mr-2 text-2xl tracking-wide text-cream">Bank Fraud Detection</strong>
              A finished team project on distributed, real-time bank-fraud detection over PaySim —
              Kafka, MinIO/Hudi medallion storage, Spark MLlib. My part: Airflow orchestration
              and the dashboard. <span className="font-bold text-ember">Completed — orchestration and dashboard were my piece.</span>
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-4 flex flex-col gap-5 rounded-[2rem] border-2 border-dashed border-flame/50 bg-flame/6 p-6 sm:flex-row sm:items-center sm:p-8">
            <span className="label inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-flame px-4 py-2.5 text-[#1a0900] sm:self-center">
              <span className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-[#1a0900] opacity-60" />
                <span className="h-2 w-2 rounded-full bg-[#1a0900]" />
              </span>
              Currently building
            </span>
            <p className="leading-relaxed font-medium text-fog">
              <strong className="display mr-2 text-2xl tracking-wide text-cream">Fantasy GPT</strong>
              Developing a GPT architecture to generate fantasy writing — a decoder-only
              Transformer built from scratch in PyTorch, trained and evaluated for
              rich, epic fantasy-style generation.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Approach() {
  const rules = [
    [Target, '01', 'Start from the problem', 'Who uses this, what goes in, what must come out, what happens when it is wrong? The model is chosen after those answers, not before.'],
    [FlaskConical, '02', 'Test before trusting', 'New examples, edge cases, failures looked at one by one. A model I have not tried to break is a model I do not understand yet.'],
    [Rocket, '03', 'The model is half the job', 'FastAPI endpoints, Docker, audit logs, checkpointed streams, dashboards. The unglamorous half is what turns a notebook into a product.'],
  ]
  return (
    <section>
      <div className={`${WRAP} pb-20 sm:pb-24`}>
        <div className="grid gap-4 md:grid-cols-3">
          {rules.map(([Icon, n, t, b], i) => (
            <Reveal key={n} delay={i * 0.08}>
              <div className={`relative h-full overflow-hidden rounded-[2rem] p-7 ${i === 1 ? 'bg-cream text-ink' : 'card-line bg-panel'}`}>
                <p aria-hidden className={`display pointer-events-none absolute -top-2 right-3 text-[6rem] leading-none select-none ${i === 1 ? 'text-ink/8' : 'text-cream/6'}`}>{n}</p>
                <span className="relative grid h-13 w-13 place-items-center rounded-2xl bg-flame text-[#1a0900] shadow-lg shadow-flame/30">
                  <Icon className="h-6.5 w-6.5" aria-hidden />
                </span>
                <h3 className="display relative mt-6 text-[1.7rem] leading-[1.02]">{t}</h3>
                <p className={`relative mt-3.5 leading-relaxed font-medium ${i === 1 ? 'text-ink/72' : 'text-fog'}`}>{b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const SKILL_ICONS = [Bot, BrainCircuit, ScanEye, Database, Layers, Cpu]

function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className={`${WRAP} pb-20 sm:pb-24`}>
        <SectionHead n="04" kicker="The toolbox"
          aside="Straight from my CV, grouped by what I use them for — language, vision, data, deployment and the maths underneath.">
          Tools behind<br />the <span className="fire-text">work</span>
        </SectionHead>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(([cat, items], i) => {
            const Icon = SKILL_ICONS[i] || Wrench
            return (
              <Reveal key={cat} delay={(i % 3) * 0.07}>
                <div className="card-line group h-full rounded-[2rem] bg-panel p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-flame/55 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className={`grid h-12 w-12 place-items-center rounded-2xl transition-transform group-hover:-rotate-6 ${i % 3 === 1 ? 'bg-cream text-ink' : 'bg-flame text-[#1a0900]'}`}>
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <span className="display text-xl text-smoke">0{i + 1}</span>
                  </div>
                  <h3 className="display mt-5 text-2xl leading-none">{cat}</h3>
                  <div className="mt-4.5 flex flex-wrap gap-1.5">
                    {items.split(' · ').map((t) => (
                      <span key={t} className="rounded-full bg-cream/7 px-3 py-1.5 text-[0.74rem] font-bold text-sand transition-colors hover:bg-flame hover:text-[#1a0900]">{t}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
        <Reveal>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="label rounded-full bg-cream px-5 py-3 text-ink">Arabic · English · French</span>
            <span className="label rounded-full border border-cream/18 px-5 py-3 text-fog">Jupyter · Colab · VS Code · Git / GitHub</span>
            <span className="label inline-flex items-center gap-2 rounded-full border border-flame/50 px-5 py-3 text-ember">
              <Gauge className="h-4 w-4" aria-hidden /> Models · APIs · Pipelines · Dashboards
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section id="journey" className="scroll-mt-24">
      <div className={`${WRAP} pb-20 sm:pb-24`}>
        <SectionHead n="05" kicker="The journey"
          aside="Laayoune to Agadir, computer science to data science — and, from February 2027, hopefully your team.">
          Education <span className="outline-cream">&amp;</span><br /><span className="fire-text">next step</span>
        </SectionHead>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <div className="relative lg:col-span-7">
            <div className="absolute top-3 bottom-3 left-[1.65rem] w-[3px] rounded-full bg-gradient-to-b from-flame via-wine to-cream/10" aria-hidden />
            <div className="space-y-4">
              {education.map((e, i) => (
                <Reveal key={e.degree} delay={i * 0.08}>
                  <div className="relative flex gap-5 sm:gap-7">
                    <span className={`relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl shadow-lg ${i === 0 ? 'bg-flame text-[#1a0900] shadow-flame/40' : 'card-line bg-panel text-flame'}`}>
                      <GraduationCap className="h-7 w-7" aria-hidden />
                    </span>
                    <div className={`card-line flex-1 rounded-[1.8rem] p-6 sm:p-7 ${i === 0 ? 'bg-gradient-to-br from-burgundy/80 to-panel' : 'bg-panel'}`}>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className={`label rounded-full px-3.5 py-1.5 ${i === 0 ? 'bg-flame text-[#1a0900]' : 'bg-cream/8 text-ember'}`}>{e.years}</span>
                        {i === 0 && <span className="label text-gold">In progress</span>}
                      </div>
                      <h3 className="display mt-4 text-2xl leading-[1.05] sm:text-[1.9rem]">{e.degree}</h3>
                      <p className="mt-2.5 font-semibold text-fog">{e.school}</p>
                      {e.note && <p className="mt-2 text-sm font-bold text-ember">{e.note}</p>}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="fire-bg relative flex h-full flex-col overflow-hidden rounded-[2rem] p-7 sm:p-9">
              <div className="dots absolute inset-0 opacity-40" aria-hidden />
              <div className="relative">
                <p className="label inline-flex rounded-full bg-ink px-4 py-2 text-gold">The internship</p>
                <p className="display mt-6 text-5xl leading-[0.92] sm:text-6xl">5 Feb<br />2027</p>
                <dl className="mt-8 space-y-2.5">
                  {[
                    ['Looking for', '6-month PFE / Master’s thesis internship'],
                    ['Fields', 'Applied AI · ML engineering · Data science'],
                    ['Agreement', 'University internship agreement (Ibn Zohr)'],
                    ['Based in', 'Agadir, Morocco'],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-2xl bg-ink/60 px-5 py-4 backdrop-blur-sm">
                      <dt className="label text-gold">{k}</dt>
                      <dd className="mt-1 leading-snug font-extrabold tracking-tight">{v}</dd>
                    </div>
                  ))}
                </dl>
                <a href="#contact" className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-cream px-7 py-4 font-extrabold text-ink shadow-2xl transition-transform hover:-translate-y-0.5">
                  Start the conversation <ArrowUpRight className="h-5 w-5" aria-hidden />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-24">
      <div className={WRAP}>
        <Reveal>
          <div className="wine-glow card-line relative overflow-hidden rounded-[2.6rem] bg-coal px-6 py-14 text-center sm:px-12 sm:py-20">
            <div className="dots absolute inset-0 opacity-50" aria-hidden />
            <div className="relative">
              <span className="label inline-flex items-center gap-2 rounded-full bg-flame px-4 py-2 text-[#1a0900]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden /> Open to PFE · Feb 2027
              </span>
              <h2 className="display mx-auto mt-8 max-w-5xl text-[clamp(2.9rem,8vw,7.5rem)] leading-[0.9]">
                Let's build<br className="hidden sm:block" /> something that<br className="hidden sm:block" /> <span className="fire-text">actually works</span>
              </h2>
              <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed font-medium text-fog">
                If your team is putting a model in front of real users — and wants someone
                who can build the model, the API, the pipeline and the dashboard around it —
                I would like to talk.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
                <a href={`mailto:${EMAIL}`}
                  className="group inline-flex max-w-full items-center gap-2.5 rounded-full bg-flame px-5 py-4 text-[0.79rem] font-extrabold whitespace-nowrap text-[#1a0900] shadow-[0_20px_50px_-12px_rgb(255_106_0/0.75)] transition-transform hover:-translate-y-0.5 sm:px-8 sm:text-base">
                  <Mail className="h-5 w-5 shrink-0" aria-hidden /> {EMAIL}
                  <ArrowUpRight className="hidden h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block" aria-hidden />
                </a>
                <a href={CV} className="inline-flex items-center gap-2.5 rounded-full bg-cream px-7 py-4 font-extrabold text-ink transition-transform hover:-translate-y-0.5">
                  <Download className="h-5 w-5" aria-hidden /> CV
                </a>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <a href={GITHUB} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-6 py-3 font-extrabold transition-colors hover:border-flame hover:text-ember">
                  <Github className="h-4.5 w-4.5" aria-hidden /> GitHub <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-6 py-3 font-extrabold transition-colors hover:border-flame hover:text-ember">
                  <Linkedin className="h-4.5 w-4.5" aria-hidden /> LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
                <span className="label inline-flex items-center gap-2 px-2 py-3 text-smoke">
                  <MapPin className="h-4 w-4 text-flame" aria-hidden /> Agadir, Morocco
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <footer className="relative overflow-hidden pt-14">
        <p aria-hidden className="display outline-cream text-center text-[clamp(3.9rem,13.6vw,12.8rem)] leading-[0.8] whitespace-nowrap opacity-70 select-none">
          Laariqbat
        </p>
        <div className={`${WRAP} relative -mt-3 flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 bg-ink/80 py-7 backdrop-blur-sm`}>
          <span className="text-sm font-bold text-fog">© 2026 Abderrahmane Laariqbat</span>
          <span className="label hidden text-smoke sm:inline">React · Vite · Tailwind · Framer Motion</span>
          <a href="#top" className="inline-flex items-center gap-2 rounded-full bg-cream/8 px-5 py-2.5 text-sm font-extrabold transition-colors hover:bg-flame hover:text-[#1a0900]">
            Back to top <ArrowUp className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </footer>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <WhatIDo />
        <Roles />
        <Solutions />
        <Flagship />
        <Work />
        <Approach />
        <Skills />
        <Journey />
        <Contact />
      </main>
    </>
  )
}
