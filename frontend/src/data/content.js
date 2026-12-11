export const PROFILE = {
  name: "Mithi Pandey",
  email: "pandeymithi08@gmail.com",
  linkedin: "https://linkedin.com/in/mithi-pandey",
  github: "https://github.com/miithi",
  instagram: "miithiiip",
  instagramUrl: "https://instagram.com/miithiiip",
};

export const PROJECTS = [
  {
    id: "artifact",
    title: "Artifact Detection",
    meta: "Master's thesis · archaeological artifact detection",
    tech: ["PyTorch", "Faster R-CNN", "Computer Vision"],
    stat: "87%",
    statLabel: "mAP across 6 artifact classes",
    line: "An end-to-end Faster R-CNN (ResNet-50 FPN) pipeline that spots and classifies artifacts in excavation imagery, with a computer vision preprocessing stage (CLAHE + Gray-World White Balance + Mild-Gamma Correction). Presented at SJSU Research Week 2026; along with a paper at IEEE AIxSET 2026.",
  },
  {
    id: "hyperdb",
    title: "HyperDB",
    meta: "A write-optimized Postgres for hyperparameter search",
    tech: ["PostgreSQL", "SQL", "Python"],
    stat: "W>R",
    statLabel: "built for write-heavy tuning runs",
    line: "A PostgreSQL extension for the flood of writes that hyperparameter tuning produces, benchmarked against stock Postgres on caching, materialized views and index-tuning trade-offs.",
  },
  {
    id: "glasses",
    title: "Glasses Finder",
    meta: "A mobile app that finds your glasses for you",
    tech: ["React Native", "Expo", "iOS / Android"],
    stat: "4–6",
    statLabel: "reference photos to learn your pair",
    line: "Enroll a few photos of your glasses from different angles, then scan the room through the live camera — it plays an audio alert when they're found.",
  },
  {
    id: "graph",
    title: "Graph Social Network",
    meta: "Friends, modeled as a graph",
    tech: ["Django", "Neo4j", "Python"],
    stat: "(:U)→",
    statLabel: "users + connections as nodes & edges",
    line: "A social networking web app with a Django backend and a Neo4j graph database, built for CS 157C (NoSQL Databases).",
  },
];

export const EXPERIENCE = [
  {
    track: "Research",
    roles: [
      {
        when: "May 2025 to May 2026, San Jose",
        title: "ML Research Assistant",
        org: "San José State University",
        line: "LoRA fine-tuning workflows for LLMs across 3 tasks (~99% fewer trainable params) and an LLM pipeline that screened 1,000+ papers for a bibliometric study.",
      },
      {
        when: "Sep 2022 to May 2023, San Jose",
        title: "ML Student Researcher",
        org: "Project Engineering Success, SJSU",
        line: "A CNN-based beam-selection model for 5G NR networks across 3 MIMO scenarios, presented at SJSU Research Week 2023.",
      },
    ],
  },
  {
    track: "Industry",
    roles: [
      {
        when: "Sep to Oct 2026, Contract",
        title: "Forward Deployed Engineer",
        org: "Stanford HAI, Upskilling Together Program",
        line: "Completed 30 forward-deployed engineering scenarios with an AI agent (Claude): production-grade data integrations, dbt/SQL pipelines, a distributed rate limiter and a SCIM identity service. Benchmarked RAG pipelines, hardened tool-using agents against prompt injection, built LLM-as-judge suites and CI regression gates, and deployed a private model server with Terraform. Capped it with a timed final: customer discovery, a working Temporal prototype and a pitch in about an hour.",
      },
      {
        when: "May to Aug 2025, San Jose",
        title: "CyberAI Intern",
        org: "WithCyber",
        line: "Deployed and optimized open-weight LLMs (Llama, Mistral, Qwen) on NVIDIA Jetson edge hardware, and taught 100 students to run LLMs locally with Ollama.",
      },
    ],
  },
];

export const EDUCATION = [
  { when: "Class of 2026", title: "MS, Computer Science", org: "San José State University" },
  { when: "Class of 2023", title: "BS, Research, Computer Science & Engineering", org: "San José State University" },
];

export const SKILLS = [
  { k: "Languages", v: ["Python", "Java", "C++", "JavaScript", "SQL", "Rust", "Haskell"] },
  { k: "ML / AI", v: ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "LoRA", "Ollama", "CV", "NLP"] },
  { k: "Data & Backend", v: ["PostgreSQL", "MySQL", "MongoDB", "Cassandra", "Neo4j", "Django", "Node.js"] },
  { k: "Front & Tools", v: ["React", "React Native", "Git", "Jupyter", "NVIDIA Jetson"] },
];

export const MARQUEE = ["LLM fine-tuning", "forward deployed engineering", "AI agents", "RAG pipelines", "PyTorch", "LLM-as-judge evals", "edge AI", "customer discovery", "computer vision", "prototype to production"];

export const BOOK_RECS = [
  { title: "Before the Coffee Gets Cold", author: "Toshikazu Kawaguchi", cover: "/assets/books/coffee_cold.jpg", color: "#F4A7B9" },
  { title: "My Year of Rest and Relaxation", author: "Ottessa Moshfegh", cover: "/assets/books/rest_relax.jpg", color: "#B9D4C2" },
];

export const TBR = [
  { title: "Blue Sisters", author: "Coco Mellors", cover: "/assets/books/blue_sisters.jpg" },
  { title: "Cleopatra and Frankenstein", author: "Coco Mellors", cover: "/assets/books/cleopatra.jpg" },
  { title: "Picking Daisies on Sundays", author: "Liana Cincotti", cover: "/assets/books/picking_daisies.jpg" },
];

const A = "https://customer-assets-wrfwihn1.emergentagent.net/job_weather-whiskers--6zsfskou/artifacts/";

export const PHOTOS = [
  { src: `${A}11d736f8d4425950_IMG_9128%204.webp`, caption: "me + caramel, nap o'clock" },
  { src: `${A}b5a88c899b3d19f0_IMG_3663.webp`, caption: "red door, good hair day" },
  { src: `${A}829354d3f63fc2ee_IMG_3117.webp`, caption: "window seat, people watching" },
  { src: `${A}a445eb4c1ca20bac_IMG_3680.webp`, caption: "golden hour twirl" },
  { src: `${A}90c61d81793c0aab_IMG_1032.webp`, caption: "holiday lights season" },
  { src: `${A}e17bed8ab3971495_249e2be9-ef34-4f78-9f68-fc3918f09bb1.webp`, caption: "golden gate, golden hour" },
  { src: `${A}0f7ce784562ecb58_IMG_0906.webp`, caption: "café corner, cozy knit" },
  { src: `${A}c60400688770b8fb_IMG_4318.webp`, caption: "sunny day on the grass" },
  { src: `${A}2d335e687f229e4b_fqs%202025-11-16%20172040.583%202.webp`, caption: "city lights on film" },
];
