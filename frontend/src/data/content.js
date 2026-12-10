export const PROFILE = {
  name: "Mithi Pandey",
  email: "mithi.pandey@sjsu.edu",
  linkedin: "https://linkedin.com/in/mithi-pandey",
  github: "https://github.com/miithi",
  instagram: "[your_instagram_handle]",
  instagramUrl: "https://instagram.com/",
};

export const PROJECTS = [
  {
    id: "artifact",
    title: "Artifact Detection",
    meta: "Master's thesis · finding history in the dirt",
    tech: ["PyTorch", "Faster R-CNN", "Computer Vision"],
    stat: "87%",
    statLabel: "mAP across 6 artifact classes",
    line: "An end-to-end Faster R-CNN (ResNet-50 FPN) pipeline that spots and classifies artifacts in excavation imagery, with a CLAHE + gray-world + gamma preprocessing stage. Presented at SJSU Research Week 2026; paper at AIXSET 2026.",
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
        when: "May to Aug 2025, San Jose",
        title: "CyberAI Intern",
        org: "WithCyber",
        line: "Deployed and optimized open-weight LLMs (Llama, Mistral, Qwen) on NVIDIA Jetson edge hardware, and taught 100 students to run LLMs locally with Ollama.",
      },
      {
        when: "Aug 2020 to May 2026",
        title: "BS + MS, Computer Science",
        org: "San José State University",
        line: "BS in Computer Science & Engineering (2023), MS in Computer Science (2026).",
      },
    ],
  },
];

export const SKILLS = [
  { k: "Languages", v: ["Python", "Java", "C++", "JavaScript", "SQL", "Rust", "Haskell"] },
  { k: "ML / AI", v: ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "LoRA", "Ollama", "CV", "NLP"] },
  { k: "Data & Backend", v: ["PostgreSQL", "MySQL", "MongoDB", "Cassandra", "Neo4j", "Django", "Node.js"] },
  { k: "Front & Tools", v: ["React", "React Native", "Git", "Jupyter", "NVIDIA Jetson"] },
];

export const MARQUEE = ["LLM fine-tuning", "computer vision", "chai on rainy days", "PyTorch", "cats > dogs", "edge AI", "iced coffee", "databases", "one more chapter"];

export const BOOK_RECS = [
  { title: "[Book title]", author: "[Author]", note: "[Why you'd love it]", color: "#F4A7B9" },
  { title: "[Book title]", author: "[Author]", note: "[Why you'd love it]", color: "#B9D4C2" },
  { title: "[Book title]", author: "[Author]", note: "[Why you'd love it]", color: "#F3D9A4" },
  { title: "[Book title]", author: "[Author]", note: "[Why you'd love it]", color: "#C9C3E6" },
];

export const TBR = [
  { title: "[TBR book 1]", color: "#E28299", h: 92 },
  { title: "[TBR book 2]", color: "#8FB59D", h: 80 },
  { title: "[TBR book 3]", color: "#E9C06E", h: 98 },
  { title: "[TBR book 4]", color: "#A59AD8", h: 86 },
  { title: "[TBR book 5]", color: "#F4A7B9", h: 76 },
  { title: "[TBR book 6]", color: "#7FA7C9", h: 94 },
];

export const PHOTOS = [
  { src: "/assets/caramel_photo.jpg", caption: "caramel, judging my reading choices" },
  { src: null, caption: "[your photo here]", tint: "#F4A7B9" },
  { src: null, caption: "[your photo here]", tint: "#B9D4C2" },
  { src: null, caption: "[your photo here]", tint: "#F3D9A4" },
];
