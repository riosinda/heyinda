import { resumeLinks } from './site';

type SummaryPart = string | { label: string; href: string };

export interface Entry {
  dates: string;
  title: string;
  place: string;
  placeHref?: string;
  summary?: string | SummaryPart[];
  highlights?: string[];
}

export const experience: Entry[] = [
  {
    dates: '2026 — Now',
    title: 'AI Engineer II',
    place: 'Rappi',
    placeHref: resumeLinks.rappi,
    summary:
      'I work end to end on Sigma, an internal product for experimentation and analytics on Rappi’s Growth team.',
    highlights: [
      'Build a conversational agent that helps analysts and product managers understand how experiments are configured without opening the console.',
      'Develop a multi-agent workflow for statistical analysis of A/B tests, with human approval at key steps.',
      'Build microservices and develop Model Context Protocol (MCP) tools and integrations for agent workflows.',
      'Use Snowflake and DAG-based workflows for Growth analytics.',
    ],
  },
  {
    dates: '2024 — 2026',
    title: 'AI Engineer',
    place: 'Fr8Technologies (Nasdaq: FRGT)',
    placeHref: resumeLinks.fr8Technologies,
    summary: [
      'I helped build ',
      { label: 'Zayren', href: resumeLinks.zayren },
      ' from the ground up with the Fr8Technologies team. Zayren predicts freight rates and matches shippers with carriers.',
    ],
    highlights: [
      'Cleaned and prepared freight data and built machine learning and deep learning models to predict rates.',
      'Integrated pricing models through a FastAPI service and worked across the frontend and backend with PostgreSQL and Google Cloud.',
      'Built computer vision tools to extract data from invoices and proof-of-delivery (POD) documents. Also worked on the POD Validator.',
      'Developed AI agents using RAG and ReAct and built Model Context Protocol (MCP) integrations.',
    ],
  },
  {
    dates: '2024 — 2027',
    title: 'AI Instructor',
    place: 'Universidad de Monterrey',
    placeHref: resumeLinks.udem,
    summary:
      'I taught university students in the 2024, 2025, and 2026 editions of Samsung Innovation Campus, covering AI fundamentals, machine learning, deep learning, and agentic systems.',
  },
  {
    dates: '2023',
    title: 'Research Intern',
    place: 'Universidad de Monterrey',
    placeHref: resumeLinks.udem,
    summary:
      'I studied MobileNet-based classification of basal cell and squamous cell carcinomas during a research stay for my undergraduate thesis. The work led to a conference paper at CLAIB 2024.',
  },
];

export interface Row {
  title: string;
  detail: string;
  dates?: string;
  detailHref?: string;
}

export const education: Row[] = [
  {
    dates: '2025',
    title: 'MSc in Information Processing',
    detail: 'Universidad Autónoma de Zacatecas',
    detailHref: resumeLinks.uaz,
  },
  {
    dates: '2023',
    title: "Bachelor's in Electronic Engineering",
    detail: 'Universidad Autónoma de Zacatecas',
    detailHref: resumeLinks.uaz,
  },
];

export const coursesAndCertifications: Row[] = [
  {
    dates: '2025',
    title: 'Machine Learning Engineer',
    detail: 'Anyone AI',
    detailHref: resumeLinks.anyoneAi,
  },
  {
    dates: '2025',
    title: 'Intro to Model Context Protocol (MCP)',
    detail: 'Scrimba',
    detailHref: resumeLinks.scrimbaMcp,
  },
  {
    dates: '2025',
    title: 'Fundamentals of AI Agents Using RAG and LangChain',
    detail: 'IBM',
    detailHref: resumeLinks.ibmRagAndLangChain,
  },
  {
    dates: '2023',
    title: 'Python 3 Programming Specialization',
    detail: 'University of Michigan',
    detailHref: resumeLinks.michiganPython,
  },
];

export const publications = [
  {
    shortTitle: 'Skin cancer classification',
    shortVenue: 'CLAIB',
    title: 'Basal Cell Carcinoma and Squamous Cell Carcinoma Classification Using MobilNet Architecture',
    venue: 'Latin American Conference on Biomedical Engineering (CLAIB)',
    year: 2024,
    doi: '10.1007/978-3-031-89514-2_25',
  },
  {
    shortTitle: 'Squat analysis for injury prevention',
    shortVenue: 'ARTIIS',
    title: 'Analysis of the Correct Execution of Free Squats for Injury Prevention: A Genetic Algorithm Approach',
    venue: 'Advanced Research in Technologies, Information, Innovation and Sustainability (ARTIIS)',
    year: 2024,
    doi: '10.1007/978-3-031-83435-6_12',
  },
  {
    shortTitle: 'Radiomics extraction tool',
    title: 'MIFE: An Easy-to-Use Web-Based Tool for Standardized Radiomics Features Extraction in Medical Images',
    venue: 'Procedia Computer Science',
    year: 2023,
    doi: '10.1016/j.procs.2023.09.017',
  },
];

export const scholarProfile = 'https://scholar.google.com/citations?user=YSfybGkAAAAJ&hl=en&oi=ao';

export const skills = [
  {
    title: 'AI agents',
    main: 'LLMs, RAG, Model Context Protocol, LangGraph',
    more: 'multi-agent systems, ReAct, LangChain, Pydantic AI, Hugging Face, LiteLLM',
  },
  {
    title: 'Machine learning',
    main: 'model training and evaluation, PyTorch, scikit-learn',
    more: 'regression and classification models, deep learning',
  },
  {
    title: 'Computer vision',
    main: 'image segmentation, object detection, OpenCV',
    more: 'image classification, document data extraction, CNN architectures, YOLO',
  },
  {
    title: 'Software and APIs',
    main: 'Python, FastAPI, microservices',
    more: 'TypeScript, Node.js, REST APIs, frontend and backend integration',
  },
  {
    title: 'AI-assisted development',
    main: 'agent harnesses, Codex, Claude Code',
    more: 'Amp, T3 Code, Claude Design',
  },
  {
    title: 'Data engineering',
    main: 'SQL, Snowflake, Apache Airflow',
    more: 'PostgreSQL, pandas, DAGs, data cleaning and preparation',
  },
  {
    title: 'Experimentation',
    main: 'A/B testing, statistical testing',
    more: 'experiment analysis, Growth analytics',
  },
  {
    title: 'Cloud and deployment',
    main: 'Google Cloud, Docker, model serving',
    more: 'Cloud Run, Git',
  },
];

/** Ruta del PDF dentro de public/, por ejemplo '/indalecio-rios-resume.pdf'. Vacío: el enlace no se muestra. */
export const resumePdf = '';
