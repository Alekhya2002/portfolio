// All of the site content lives here. Edit this file to change the text or links.
// Optional links: leave a value empty ("") and the button is hidden.

export const profile = {
  name: "Alekhya Gorugantu",
  role: "AI engineer and researcher",
  headline: "I build AI systems that make hard, slow work fast and trustworthy.",
  intro:
    "Master of Science in Engineering student in Computer and Information Science at the University of Pennsylvania. For two years at ISS Stoxx I built LLM agents and data validation tools, and I worked on a risk score used by financial institutions. My research covers medical imaging and explainable AI.",
  location: "Philadelphia, PA",
  email: "alekhyag@engineering.upenn.edu",
  phone: "+1 (215) 391-0750",
  linkedin: "https://www.linkedin.com/in/alekhyagorugantu/",
  scholar: "https://scholar.google.com/citations?user=1dPjcysAAAAJ&hl=en",
  github: "https://github.com/Alekhya2002",
  resume: "/Alekhya_Gorugantu_Resume.pdf",
};

export const impact = [
  { value: "12 to 14 h", sub: "validation run cut to 1 to 2 hours" },
  { value: "50", sub: "parallel threads in one Python framework" },
  { value: "9.89 / 10", sub: "B.Tech CGPA, Gold Medalist" },
  { value: "4", sub: "peer reviewed publications" },
  { value: "2", sub: "Shining Star awards at ISS" },
];

export const about = [
  "I like problems where a person spends hours on checking, comparing, or searching, and a well designed system can do that work in minutes. At ISS Stoxx that meant replacing a pile of R scripts with one parallel Python framework, and then building agents that answer business questions and review documents.",
  "My academic work started with a B.Tech in Information Technology with Honors in Artificial Intelligence at Somaiya Vidyavihar University, where I graduated as a Gold Medalist. That is where I published four papers on object detection, lung cancer imaging, and explainable neural networks.",
  "Now at Penn I am studying artificial intelligence, machine learning, and databases, teaching as a Teaching Assistant, and looking for research and industry roles where I can build AI that people can trust and understand.",
];

export const speedup = {
  title: "Validation framework migration",
  note: "ISS Stoxx, R scripts to one parallel Python framework",
  rows: [
    { label: "Full validation run", before: 13, after: 1.5, unit: "hours", beforeLabel: "12 to 14 hours", afterLabel: "1 to 2 hours" },
    { label: "Input validation", before: 360, after: 20, unit: "minutes", beforeLabel: "6 hours", afterLabel: "20 minutes" },
    { label: "Output validation", before: 300, after: 15, unit: "minutes", beforeLabel: "5 hours", afterLabel: "15 minutes" },
  ],
};

export const experience = [
  {
    org: "Institutional Shareholder Services (ISS Stoxx)",
    place: "Mumbai, India",
    roles: [
      { title: "Analyst", dates: "Jul 2024 to Jul 2026" },
      { title: "Development Intern", dates: "Jan 2024 to Jul 2024" },
    ],
    summary:
      "I worked on the Cyber Risk Score, a product used by financial institutions, and then on a set of AI tools that were built in a style that lets agents call separate tools. Several of them were later merged into the ISS QA2 tool.",
    work: [
      {
        name: "Validation framework (EPSC)",
        text: "Replaced more than six R scripts with one parallel Python framework that runs up to 50 threads. It has a configuration mode, retries failed XML files, and can generate backtests through an API.",
        tags: ["Python", "Concurrency", "Backtesting"],
      },
      {
        name: "Cyber Risk Score validation",
        text: "Validated large datasets by comparing API responses with database sources and parsing LLM JSON output into Pandas. Ran regression testing on the data and reported the results in Excel.",
        tags: ["APIs", "Pandas", "Regression testing"],
      },
      {
        name: "Ask BI",
        text: "A multi agent business intelligence tool on Azure OpenAI. A supervisor agent routes each question to an intent agent, a dataset agent, and a mode agent, then to SQL, semantic, or hybrid analysis, and finishes with insights and follow up questions.",
        tags: ["Azure OpenAI", "Multi-agent", "Text-to-SQL"],
      },
      {
        name: "DocQA",
        text: "Parses and chunks Confluence pages, audit reports, and logs, then uses separate agents to check quality, find sensitive data, and measure coverage.",
        tags: ["RAG", "Agents", "Document review"],
      },
      {
        name: "Test Vector SmartGen",
        text: "Co-built with a teammate. It generates test cases that include boundary, zero, NULL, and not disclosed values, and produces a coverage report with an explanation written by AI.",
        tags: ["LLM", "Test generation"],
      },
      {
        name: "NLP test case prioritizer",
        text: "Ranks test cases using sentence embeddings, cosine similarity, keyword weighting, and clustering so that the most valuable tests run first.",
        tags: ["Embeddings", "Clustering", "NLP"],
      },
      {
        name: "AI skills tool",
        text: "Cross validates employee skill data, stores it in a vector database, and recommends courses with an LLM.",
        tags: ["Vector database", "LLM"],
      },
    ],
    extras:
      "I wrote the documentation in Confluence and GitLab, built the slide decks, presented at the QBIT AI Symposium and Demo Day, mentored an intern who later converted to a full time role, and received two Shining Star awards, in September 2024 and March 2026.",
  },
];

export const earlier = [
  { org: "DeepCytes Cyber Labs", role: "Cyber Research Intern", dates: "2023" },
  { org: "(n)Code Solutions", role: "Development Intern, government portal", dates: "2023" },
  { org: "KJ Somaiya College", role: "Technical Intern, vegetation mapping and solar panel fault detection", dates: "2022 to 2023" },
];

export const projects = [
  {
    title: "Lung Cancer Detection from CT Scans",
    tag: "Medical imaging",
    text: "Compared a hybrid of DenseNet201 and ResNet50 with EfficientNet B3 on four class CT data. EfficientNet B3 reached the best result at 94.29 percent test accuracy. This work became a Springer paper.",
    stack: ["PyTorch", "CNNs", "Transfer learning"],
    link: "https://github.com/Alekhya2002/Lung-Cancer-Detection-and-Classification",
  },
  {
    title: "LRP Detective",
    tag: "Explainable AI",
    text: "A Layer-wise Relevance Propagation framework built on VGG16. It explains what the network looked at in images and in live video at more than 20 frames per second.",
    stack: ["Explainability", "VGG16", "Real time"],
    link: "",
  },
  {
    title: "Swin Transformer for Robust Object Detection",
    tag: "Computer vision",
    text: "Fine tuned a Swin Transformer on BDD100K and compared it with Faster R-CNN, YOLOv5, and DETR in day, night, fog, and rain. It reached 46.7 mAP at 0.5 intersection over union.",
    stack: ["Object detection", "BDD100K", "Autonomous driving"],
    link: "",
  },
  {
    title: "Strike Lab",
    tag: "Quantitative finance",
    text: "An options analytics workbench that runs entirely in the browser. It prices options, solves implied volatility, builds a volatility surface, and stress tests multi-leg strategies with a Monte Carlo risk engine. 26 tests check the numerics against independent references. I directed the design and checked the math while an AI coding assistant wrote the implementation.",
    stack: ["React", "TypeScript", "Black-Scholes", "Monte Carlo"],
    link: "https://github.com/Alekhya2002/strike-lab",
    demo: "https://alekhya2002.github.io/strike-lab/",
  },
  {
    title: "NHL Statistics Website",
    tag: "Databases, CIS 5500",
    text: "A hockey statistics website built by a team of four on NHL data. I set up the shared AWS RDS PostgreSQL database for the team.",
    stack: ["PostgreSQL", "AWS RDS", "Team project"],
    link: "",
  },
];

export const publications = [
  {
    title: "Leveraging Swin Transformer for Robust Object Detection in Autonomous Vehicles",
    venue: "IEEE, International Conference on Computing, Intelligence, and Application",
    year: "2025",
  },
  {
    title: "Lung Cancer Detection Using Medical Image Processing",
    venue: "Springer, International Conference on Artificial Intelligence and Networking",
    year: "2025",
  },
  {
    title: "Towards Explainable Neural Networks: Investigating Image Pixels Contributions with LRP and Explainable AI",
    venue: "Springer, International Conference on Artificial Intelligence and Networking",
    year: "2025",
  },
  {
    title: "Transforming College Counseling: An In-House Solution for Student Mental Wellness",
    venue: "IEEE, International Conference for Innovation in Technology (INOCON)",
    year: "2023",
  },
];

export const teaching = [
  {
    title: "Teaching Assistant, Biomedical Image Analysis (CIS/BE 5370)",
    place: "University of Pennsylvania",
    dates: "Fall 2026 to present",
    text: "I support instruction through recitations and office hours, help students, and grade assignments with feedback.",
  },
  {
    title: "Mentor at ISS Stoxx",
    place: "ISS Stoxx",
    dates: "2024 to 2026",
    text: "I mentored an intern who later converted to a full time role, and I regularly helped newer teammates understand technical concepts and workflows.",
  },
  {
    title: "Volunteer teacher, Seva Aur Sahyog",
    place: "Non profit organization",
    dates: "Volunteer",
    text: "I taught workshops through the organization's orphanage outreach.",
  },
  {
    title: "Class representative",
    place: "Somaiya Vidyavihar University",
    dates: "All four years of B.Tech",
    text: "I coordinated between students and faculty and supported classmates with academic concerns.",
  },
];

export const education = [
  {
    school: "University of Pennsylvania",
    degree: "M.S.E. in Computer and Information Science",
    dates: "Fall 2026 to May 2028 (expected)",
    detail: "GPA 3.67 / 4.00. Coursework: Artificial Intelligence, Databases, Machine Learning, Operating Systems, Ethical Algorithms.",
  },
  {
    school: "Somaiya Vidyavihar University",
    degree: "B.Tech. in Information Technology, Honors in Artificial Intelligence",
    dates: "Graduated May 2024",
    detail: "CGPA 9.89 / 10. Gold Medalist.",
  },
];

export const skills = [
  { group: "Programming and data", items: ["Python", "SQL", "R", "Java", "JavaScript", "Pandas", "NumPy", "PostgreSQL", "Databricks", "Streamlit", "Git", "Excel", "Power BI", "Tableau", "Docker", "Kubernetes"] },
  { group: "LLMs and agents", items: ["Azure OpenAI", "Prompt engineering", "Multi-agent workflows", "Vector databases", "Text-to-SQL", "Structured JSON output parsing", "Evaluation"] },
  { group: "AI and machine learning", items: ["Machine learning", "Deep learning", "NLP", "Clustering", "Computer vision", "PyTorch", "TensorFlow", "Scikit-learn"] },
];

export const beyond = [
  "Finance head of the Penn Rangoli club.",
  "Took part in several hackathons, including the Smart India Hackathon Kavach, where I worked on a C and C++ application that analyzes video of a house gate to detect theft.",
];
