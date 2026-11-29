import quickai960 from "../assets/projects/quickai-960.webp";
import quickai1800 from "../assets/projects/quickai-1800.webp";
import jobportal960 from "../assets/projects/jobportal-960.webp";
import jobportal1800 from "../assets/projects/jobportal-1800.webp";
import churn960 from "../assets/projects/churn-960.webp";
import churn1800 from "../assets/projects/churn-1800.webp";
import resume960 from "../assets/projects/resumebuilder-960.webp";
import resume1800 from "../assets/projects/resumebuilder-1800.webp";
import cloud960 from "../assets/projects/cloudstore-960.webp";
import cloud1800 from "../assets/projects/cloudstore-1800.webp";

export interface ProjectShot {
  small: string;
  large: string;
}

export interface Project {
  name: string;
  tagline: string;
  summary: string;
  stack: string[];
  code: string;
  live?: string;
  shot?: ProjectShot;
}

export const projects: Project[] = [
  {
    name: "QuickAI",
    tagline: "AI SaaS with 6+ tools and 3 subscription tiers.",
    summary:
      "Article and image generation, background removal and resume review, used by 100+ people. Redis caching speeds up AI responses, and PostgreSQL indexing cut query latency by 40%.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Redis", "Clerk", "OpenAI"],
    code: "https://github.com/sanjayrawatt/QuickAI-Full-Stack",
    live: "https://quick-ai-full-stack-lemon.vercel.app/",
    shot: { small: quickai960, large: quickai1800 },
  },
  {
    name: "Job Portal",
    tagline: "A hiring marketplace for recruiters and candidates.",
    summary:
      "Recruiter and candidate workflows on a normalized MongoDB schema, with Clerk sign-in and Sentry to catch production errors early.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Clerk", "Sentry"],
    code: "https://github.com/sanjayrawatt/Job-Portal-Fullstack",
    live: "https://job-portal-fullstack-client-rho.vercel.app/",
    shot: { small: jobportal960, large: jobportal1800 },
  },
  {
    name: "Churn Prediction",
    tagline: "An XGBoost model with 93% ROC-AUC, served by FastAPI.",
    summary:
      "Trained on 7,000+ telecom records with feature engineering. FastAPI serves real-time and batch predictions in under 200 ms, with a Streamlit dashboard on top.",
    stack: ["Python", "Scikit-learn", "XGBoost", "FastAPI", "Streamlit"],
    code: "https://github.com/sanjayrawatt/Customer-Churn-Prediction",
    live: "https://customer-churn-prediction-mu7mqjyfcsxzvqqhxztgij.streamlit.app/",
    shot: { small: churn960, large: churn1800 },
  },
  {
    name: "AI Resume Builder",
    tagline: "Live editing, Gemini rewrites and one-click PDF export.",
    summary: "A resume builder with real-time editing, templates, Gemini-powered rewrites and image optimization.",
    stack: ["React", "Node.js", "MongoDB", "Gemini API"],
    code: "https://github.com/sanjayrawatt/AI-Resume-Builder",
    live: "https://ai-resume-builder-rho-snowy.vercel.app",
    shot: { small: resume960, large: resume1800 },
  },
  {
    name: "CloudStore",
    tagline: "File storage with client-side encryption.",
    summary: "Upload, view and manage files on S3-style storage, with JWT sign-in and encryption in the browser.",
    stack: ["React", "Node.js", "Express", "MongoDB", "AWS", "JWT", "CryptoJS"],
    code: "https://github.com/sanjayrawatt/cloud-storage-client",
    live: "https://my-secure-cloud-storage.netlify.app/",
    shot: { small: cloud960, large: cloud1800 },
  },
  {
    name: "AI Workflow Tool",
    tagline: "Automated data cleanup with ML anomaly checks.",
    summary: "Upload Excel or CSV, preprocess it automatically, flag anomalies with ML and export structured reports.",
    stack: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
    code: "https://github.com/sanjayrawatt/ai-workflow-tool",
    live: "https://ai-workflow-tool-ayicuduwnom9ttcknnrv9y.streamlit.app/",
  },
  {
    name: "Urvann Plant Store",
    tagline: "A MERN e-commerce store for plants.",
    summary: "Catalog, cart, orders and an admin panel, on a REST API with Node.js, Express and MongoDB.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
    code: "https://github.com/sanjayrawatt/urvann-plant-store",
  },
  {
    name: "MERN CRM",
    tagline: "Contacts, deals and sales analytics.",
    summary: "A CRM with contacts, deals, activity tracking and analytics dashboards for sales teams.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Redux"],
    code: "https://github.com/sanjayrawatt/mern-crm-app",
  },
];
