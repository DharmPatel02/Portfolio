// Source of truth: ../../portfolio-content.md (fact-checked 2026-10-16).
// Do not add metrics, skills, or claims that are not in that file.

export const profile = {
  name: "Dharm Patel",
  role: "Software engineer and ML engineer",
  headline: "I build backends that stay correct through outages and ML models that abstain when confidence is low.",
  sub: "M.S. Computer Science at Rutgers, graduating December 2026. Open to full-time SDE and ML Engineer roles.",
  /** Side-card status line. The start date is said once, in the contact sentence. */
  availability: "Based in New Brunswick, NJ",
  email: "dharmpatel0002@gmail.com",
  linkedin: "https://www.linkedin.com/in/dharmpatel02",
  github: "https://github.com/DharmPatel02",
  leetcode: "https://leetcode.com/u/dharmpatel/",
  /** Set to "/resume.pdf" once public/resume.pdf exists. */
  resume: null as string | null,
};

export const focus = {
  eng: {
    title: "Software engineering",
    items: [
      "Backends with Spring Boot and FastAPI",
      "AWS serverless and IoT systems",
      "Real-time apps over WebSockets",
      "Docker deploys on Render and Netlify",
    ],
  },
  ml: {
    title: "Machine learning",
    items: [
      "Calibrated models that abstain when unsure",
      "Search and retrieval for question answering",
      "Computer vision with MediaPipe and CNNs",
      "Recommender systems",
    ],
  },
};

export const facts = [
  { value: "4.0 GPA", label: "M.S. Computer Science, Rutgers", icon: "grad" },
  { value: "1 year", label: "full-time software developer", icon: "work" },
  { value: "Winner", label: "HackHERS 2026", icon: "trophy" },
  { value: "IEEE", label: "ICICT 2024 paper", icon: "paper" },
] as const;

export const about = [
  "I'm a Computer Science grad student at Rutgers, and I work on backend systems and machine learning. Before grad school, I spent a year as a full-time Software Developer at Wave Visions. I built a serverless IoT backend on AWS that connected physical devices to the cloud over MQTT. At Rutgers, I'm a Part-Time Lecturer. I lead recitations for 50+ students each semester and debug student code in office hours.",
  "Most of my projects are about handling failure. My backends put timeouts and fallbacks on calls to other services. My ML models are calibrated and abstain when they are unsure instead of guessing. I've also had a bugfix merged into Bloomberg's causal-ts library.",
  "Outside of code, I play chess, listen to music, and cook.",
];

export interface Role {
  title: string;
  /** Employment type, shown as a badge so recruiters can tell full-time from internships at a glance. */
  type: "Full-time" | "Part-time" | "Internship";
  org: string;
  place?: string;
  dates: string;
  points: string[];
  tech?: string[];
  /** Short roles (the ~2-month internships) render as a slim one-line card. */
  compact?: boolean;
}

export const experience: Role[] = [
  {
    title: "Part-Time Lecturer",
    type: "Part-time",
    org: "Rutgers University",
    place: "New Brunswick, NJ",
    dates: "2025 – present",
    points: [
      "Lead recitations in programming and CS fundamentals for 50+ students per semester.",
      "Design slide decks and practice material, and hold office hours to debug student code one-on-one.",
    ],
  },
  {
    title: "Software Developer",
    type: "Full-time",
    org: "Wave Visions",
    place: "India",
    dates: "Jan 2024 – Dec 2024",
    points: [
      "Built a serverless IoT backend on AWS with 8 Lambda functions and 41 API Gateway routes, backed by DynamoDB.",
      "Connected physical devices to the cloud using MQTT over AWS IoT Core with SigV4-signed requests.",
      "Diagnosed and fixed an optimistic-update race condition that let device state drift out of sync with the UI.",
    ],
    tech: ["AWS Lambda", "API Gateway", "DynamoDB", "IoT Core", "MQTT", "Python", "JavaScript"],
  },
  {
    title: "Web Developer Intern",
    type: "Internship",
    org: "Prolog Infotech",
    dates: "May 2023 – Jun 2023",
    points: ["Built React components, Express.js and MongoDB REST endpoints, and JWT role-based access for an inventory management system."],
    compact: true,
  },
  {
    title: "Web Developer Intern",
    type: "Internship",
    org: "Webbrains Technologies",
    dates: "May 2022 – Jun 2022",
    points: ["Built a responsive React frontend and reusable UI components, with full CRUD over an Express.js and MongoDB backend."],
    compact: true,
  },
];

// Title, authors, and DOI verified via Crossref on 2026-10-20.
export const publication = {
  title: "Deep Transfer Learning based Light-weight Agricultural Pest Classification Model using Convolutional Neural Networks",
  venue: "IEEE ICICT 2024",
  authors: "Dharm Patel, Aarya Bhatt, Vatsal Ajmeri, Parth Goel",
  summary:
    "Transfer learning with an EfficientNetB5 CNN to classify agricultural pests from images.",
  url: "https://doi.org/10.1109/ICICT60155.2024.10544420" as string | null,
  related: "pest-classification",
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "Java", "TypeScript", "JavaScript", "C++", "SQL"] },
  {
    group: "Backend and systems",
    items: ["Spring Boot", "FastAPI", "Express.js", "REST APIs", "WebSockets", "asyncio", "Kafka", "Redis", "Quartz", "JPA", "HikariCP", "Event-driven architecture"],
  },
  {
    group: "Machine learning",
    items: [
      "PyTorch",
      "TensorFlow / Keras",
      "Hugging Face Transformers",
      "scikit-learn",
      "Calibration and conformal prediction",
      "Retrieval (BM25, dense, hybrid)",
      "NLI",
      "MediaPipe",
      "LangChain",
      "Gemini API",
    ],
  },
  {
    group: "Cloud and DevOps",
    items: [
      "AWS (Lambda, API Gateway, DynamoDB, IoT Core, S3, EC2)",
      "Docker",
      "Kubernetes",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "k6",
      "Nginx",
      "Render",
      "Netlify",
      "Supabase",
    ],
  },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Three.js", "Chrome extensions"] },
  { group: "Data and tools", items: ["PostgreSQL", "MongoDB", "DynamoDB", "SQLite", "MQTT", "Git", "Linux"] },
];

export const education = [
  {
    degree: "M.S. Computer Science",
    school: "Rutgers University, New Brunswick",
    detail: "GPA 4.0. Expected December 2026.",
  },
  {
    degree: "B.Tech Computer Science",
    school: "Charotar University of Science & Technology, India",
    detail: "CGPA 9.23. 2024.",
  },
];

// Contributions to other people's repos (project/15). One merged PR: don't inflate it.
export const openSource = [
  {
    repo: "Bloomberg causal-ts",
    repoUrl: "https://github.com/bloomberg/causal-ts",
    about: "Python library for causal discovery from time series",
    what: "Fixed a metric that returned NaN recall, with a warning, when the ground truth had no links. Added three regression tests and a changelog entry. The maintainer merged it.",
    pr: "PR #211",
    prUrl: "https://github.com/bloomberg/causal-ts/pull/211",
    date: "November 2026",
  },
];

export const recognition = [
  "Winner, HackHERS 2026 (DeathBox)",
  "Open-source contributor, Bloomberg causal-ts (merged PR #211)",
  "IEEE ICICT 2024 publication",
];
