# Abderrahmane Laariqbat — AI Engineer & Data Scientist

Personal portfolio of **Abderrahmane Laariqbat** — Data Science & AI Master's
student at Ibn Zohr University, Agadir, seeking a **6-month PFE / Master's
thesis internship in Applied AI, ML Engineering or Data Science, available
5 February 2027**.

**Live:** https://abderrahmanelaariqbat.github.io/Laariqbat-portfolio/

## What's inside

- **Flagship case study** — *Detection of Hallucinations by Contradiction*:
  a fine-tuned MiniLM guardrail that checks whether a generated statement
  contradicts its source (held-out test F1 **0.881**, recall **0.907**, vs a
  DeBERTa NLI baseline at 0.863), with an interactive illustration of the idea.
- **Selected work** — an LLM candidate-matching platform (45+ endpoints),
  a Kafka/Spark real-time bus tracker, plant-disease computer vision
  (90.7% test accuracy), an XGBoost crop-yield pipeline (R² 0.92), and an
  ML library written from scratch.
- Approach, skills, education — every number measured on held-out data,
  nothing padded.

## Stack

React · Vite · Tailwind CSS · Framer Motion · Lucide

Bold design system built from the portrait itself: warm black, burgundy
burning into vivid orange, Anton poster type, Archivo for text, JetBrains
Mono for labels. Rounded cards, marquee, animated real metrics, an
interactive contradiction checker. Responsive, keyboard-accessible, and
`prefers-reduced-motion` aware.

## Run it

```bash
npm install
npm run dev      # local development at /
npm run build    # production build for /Laariqbat-portfolio/
```

Deployment is automatic: every push to `main` builds the site, decodes the portrait
from `assets/profile.jpg.b64` into `dist/` (it was published through a
text-only connector), compiles the CV from
`cv/Abderrahmane_Laariqbat_CV_EN.tex` (so the download is always the current
CV, never a stale PDF), and publishes to GitHub Pages
(`.github/workflows/static.yml`).

## Contact

abderrahmanelaariqbat@gmail.com ·
[GitHub](https://github.com/AbderrahmaneLAARIQBAT) ·
[LinkedIn](https://www.linkedin.com/in/abderrahmane-laariqbat-595b2a376/)
