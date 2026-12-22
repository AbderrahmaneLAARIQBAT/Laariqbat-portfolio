# Abderrahmane Laariqbat — AI Engineer & Data Scientist

Personal portfolio of **Abderrahmane Laariqbat** — Data Science & AI Master's
student at Ibn Zohr University, Agadir, seeking a **6-month PFE / Master's
thesis internship in Applied AI, ML Engineering or Data Science, available
5 February 2027**.

**Live:** https://abderrahmanelaariqbat.github.io/Laariqbat-portfolio/

## What's inside

- **Skills and roles first** — what I do, the posts I can hold (applied AI,
  ML engineering, data science, NLP / LLM, computer vision, data
  engineering), and the toolbox behind the work.
- **Flagship function** — *Detection of Hallucinations by Contradiction*:
  a fine-tuned MiniLM guardrail that checks whether a generated statement
  contradicts its source, with an interactive illustration — and the **real model itself**: type a
  source and a statement, and my fine-tuned MiniLM runs entirely in your
  browser (ONNX + Transformers.js, loaded only on click, nothing sent to a
  server) and returns its actual score.
- **Selected work** — what each system does: an LLM candidate-matching
  platform, a Kafka/Spark real-time bus tracker, plant-disease computer
  vision, an XGBoost crop-yield pipeline, and an ML library written from
  scratch.
- Approach, skills, education — functions and skills, nothing padded.
## Stack

React · Vite · Tailwind CSS · Framer Motion · Lucide

Bold design system built from the portrait itself: warm black, burgundy
burning into vivid orange, Anton poster type, Archivo for text, JetBrains
Mono for labels. Rounded cards, marquee, role cards, an
interactive contradiction checker. Responsive, keyboard-accessible, and
`prefers-reduced-motion` aware.

## Run it

```bash
npm install
npm run dev      # local development at /
npm run build    # production build for /Laariqbat-portfolio/
```

Deployment is automatic: every push to `main` builds the site, exports the
real MiniLM checkpoint to `dist/model` (`scripts/export_model.py`, cached
between deploys — no model binary in git), decodes the portrait
from `assets/profile.jpg.b64` into `dist/` (it was published through a
text-only connector), compiles the CV from
`cv/Abderrahmane_Laariqbat_CV_EN.tex` (so the download is always the current
CV, never a stale PDF), and publishes to GitHub Pages
(`.github/workflows/static.yml`).

## Contact

abderrahmanelaariqbat@gmail.com ·
[GitHub](https://github.com/AbderrahmaneLAARIQBAT) ·
[LinkedIn](https://www.linkedin.com/in/abderrahmane-laariqbat-595b2a376/)


