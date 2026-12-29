export interface Project {
  name: string;
  summary: string;
  stack: string;
  /** Sin enlace, el título se muestra como texto normal. */
  href?: string;
}

export const projects: Project[] = [
  {
    name: 'Experimentation agent',
    summary:
      'A conversational agent at Rappi that helps analysts and product managers understand how an experiment is configured without opening the console.',
    stack: 'Pydantic AI, LiteLLM',
  },
  {
    name: 'Experimentation engine',
    summary:
      'A multi-agent system at Rappi that runs statistical tests on experiment data, with people approving the key steps.',
    stack: 'FastAPI, LangGraph, Snowflake, Cloud Run',
  },
  {
    name: 'POD Validator',
    summary: 'A service at Freight Technologies that checks proof-of-delivery documents with a vision model.',
    stack: 'FastAPI, vision model, Cloud Run',
  },
  {
    name: 'Pricing API',
    summary: 'Freight pricing models served to other systems at Freight Technologies.',
    stack: 'FastAPI',
  },
  {
    name: 'Skin image segmentation',
    summary:
      'Graduate thesis. Finds and outlines skin lesions in dermatological images from the ISIC dataset.',
    stack: 'Mask R‑CNN',
  },
];
