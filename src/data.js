// Every fact on this site comes from Abderrahmane's CV and project records.
// Skills, roles and what the systems do — no scores, no testimonials,
// no years-of-experience theatre.

export const BASE = import.meta.env.BASE_URL
export const EMAIL = 'abderrahmanelaariqbat@gmail.com'
export const GITHUB = 'https://github.com/AbderrahmaneLAARIQBAT'
export const LINKEDIN = 'https://www.linkedin.com/in/abderrahmane-laariqbat-595b2a376/'
export const CV = `${BASE}CV_Abderrahmane_Laariqbat.pdf`
export const PHOTO = `${BASE}profile.jpg`

export const projects = [
  {
    n: '02', year: '2026', wide: true,
    title: 'Intern AI Platform',
    sub: 'LLM candidate matching, as a real product',
    note: '45+ API endpoints behind it, with accounts, roles and an audit log.',
    does: ['CV parsing', 'Candidate matching', 'Notifications', 'Dashboard'],
    body: 'A full-stack platform that automates internship intake: CVs are parsed, understood, and matched to offers by an engine built on LangChain, spaCy and scikit-learn. Around the model sits everything a product actually needs — JWT auth, role-based access, an audit log, WebSocket notifications and an analytics dashboard — deployed with Docker Compose.',
    tech: ['FastAPI', 'PostgreSQL', 'React / TypeScript', 'LangChain', 'spaCy', 'scikit-learn', 'Docker'],
    flow: ['CV', 'Parse', 'Match', 'Decide'],
    specs: [['Backend', 'FastAPI · PostgreSQL'], ['Matching', 'LangChain · spaCy · scikit-learn'], ['Access', 'JWT · role-based · audit log'], ['Live', 'WebSocket notifications'], ['Deploy', 'Docker Compose']],
    link: 'https://github.com/AbderrahmaneLAARIQBAT/Internship-AI-Platform-',
  },
  {
    n: '03', year: '2026',
    title: 'Real-Time Bus Tracker',
    sub: 'Streaming GPS, end to end',
    note: 'Events keep flowing safely thanks to checkpointing — nothing lost if a job restarts.',
    does: ['GPS streaming', 'Live ETA', 'SQL analytics'],
    body: 'Kafka ingests GPS events, Spark Structured Streaming processes them with checkpointing into Parquet on HDFS, a Haversine UDF computes each bus’s ETA, and a Hive external table opens the stream to SQL analytics.',
    tech: ['Kafka', 'PySpark', 'HDFS', 'Hive', 'Python'],
    flow: ['GPS', 'Kafka', 'Spark', 'Hive'],
    link: 'https://github.com/AbderrahmaneLAARIQBAT/Real-Time-Bus-Tracker',
  },
  {
    n: '04', year: '2025',
    title: 'Plant Disease Detection',
    sub: 'Computer vision a farmer can open',
    note: 'Tested on leaf photos it had never seen: about 9 in 10 classified correctly (90.7%).',
    does: ['Leaf photo in', 'Disease detection', 'Real-time app'],
    body: 'CNN and ResNet models trained on PlantDoc with augmentation, then put in front of a user: a Streamlit app doing real-time inference from a single leaf photo.',
    tech: ['PyTorch', 'TensorFlow', 'OpenCV', 'ResNet', 'Streamlit'],
    flow: ['Leaf', 'CNN', 'ResNet', 'App'],
    link: 'https://github.com/AbderrahmaneLAARIQBAT/Plant-Disease-Detector-System',
  },
  {
    n: '05', year: '2025',
    title: 'AgriSmart',
    sub: 'Crop-yield prediction pipeline',
    note: 'Checked with cross-validation before being served as an API (R² 0.92).',
    does: ['Yield prediction', 'REST API', 'SQL database'],
    body: 'An end-to-end XGBoost pipeline: feature engineering, cross-validation, model serialization, and production-ready FastAPI REST endpoints over a relational SQL database.',
    tech: ['XGBoost', 'scikit-learn', 'FastAPI', 'SQL'],
    flow: ['Data', 'Features', 'XGBoost', 'API'],
    link: 'https://github.com/nassimatk/agriSmart_Project',
  },
  {
    n: '06', year: '',
    title: 'DeepKit-ml',
    sub: 'Machine learning, from first principles',
    does: ['Algorithms by hand', 'Optimisation', 'Pure Python'],
    body: 'A lightweight ML library written from scratch in Python — the core algorithms and their optimisation, implemented by hand to understand what the frameworks are actually doing underneath.',
    tech: ['Python', 'Core algorithms', 'Optimisation'],
    flow: ['Maths', 'Code', 'Test', 'Learn'],
    link: 'https://github.com/AbderrahmaneLAARIQBAT/Deepkit-ml',
  },
  {
    n: '07', year: '2026',
    title: 'Bank Fraud Detection',
    sub: 'Real-time fraud detection, distributed',
    does: ['Real-time detection', 'Streaming pipeline', 'Medallion storage'],
    body: 'Distributed real-time bank-fraud detection over PaySim transactions.',
    tech: ['Kafka', 'Spark MLlib', 'MinIO', 'Apache Hudi', 'Airflow', 'Grafana', 'PaySim', 'Docker'],
    flow: ['PaySim', 'Kafka', 'Spark', 'Grafana'],
    link: 'https://github.com/ChouaibMediana/BigData_ADIA01_Poject-',
  },
]

export const skills = [
  ['NLP & GenAI', 'Transformers · LLMs · RAG · Agentic AI · LangChain · spaCy · NLTK · TF-IDF · Fine-tuning & transfer learning'],
  ['ML & Deep Learning', 'PyTorch · TensorFlow · scikit-learn · XGBoost · CNN · ANN · SVM · KNN · K-Means · Regression · Time series · Cross-validation · Feature engineering · Model evaluation'],
  ['Computer Vision', 'OpenCV · YOLO · ResNet · U-Net · Faster R-CNN · Image classification & segmentation · Medical imaging'],
  ['Data Engineering', 'Kafka · PySpark · Airflow · Hadoop · PostgreSQL · MySQL · Pandas · NumPy · SQL'],
  ['MLOps & Deployment', 'FastAPI · REST APIs · Docker · Streamlit · Git / GitHub · Model serialization'],
  ['Foundations', 'Statistics · Probability · Linear algebra · Optimisation · Python · Java · C/C++ · MATLAB · Jupyter'],
]

export const education = [
  { years: '2025 — Present', degree: 'Master, Excellence in Data Science & Artificial Intelligence', school: 'Faculty of Science, Ibn Zohr University · Agadir', note: 'PFE / thesis internship from 5 February 2027' },
  { years: '2024 — 2025', degree: 'Licence, Excellence in Data Science & Artificial Intelligence', school: 'Faculty of Science, Ibn Zohr University · Agadir', note: '' },
  { years: '2021 — 2023', degree: 'DUT, Computer Science', school: 'École Supérieure de Technologie · Laayoune', note: '' },
]
