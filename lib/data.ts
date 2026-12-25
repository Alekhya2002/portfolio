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

export type Stat = { value: string; sub: string; count?: number; decimals?: number; suffix?: string };

export const impact: Stat[] = [
  { value: "12 to 14 h", sub: "validation run cut to 1 to 2 hours" },
  { value: "50", sub: "parallel threads in one Python framework", count: 50 },
  { value: "9.89 / 10", sub: "B.Tech CGPA, Gold Medalist", count: 9.89, decimals: 2, suffix: " / 10" },
  { value: "4", sub: "peer reviewed publications", count: 4 },
  { value: "9", sub: "industry and research roles since 2021", count: 9 },
];

export const focus = [
  "LLM agents",
  "medical imaging",
  "explainable AI",
  "data validation at scale",
  "computer vision",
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

export type Role = {
  org: string;
  place: string;
  title: string;
  dates: string;
  category: "Industry" | "Research" | "Development";
  bullets: string[];
};

// The ISS Analyst role also shows the tool cards and the speedup chart below.
export const issWork = [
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
];

export const issExtras =
  "I wrote the documentation in Confluence and GitLab, built the slide decks, presented at the QBIT AI Symposium and Demo Day, mentored an intern who later converted to a full time role, and received two Shining Star awards, in September 2024 and March 2026. Several of the AI tools were built in a style that lets agents call separate tools, and they were later merged into the ISS QA2 tool.";

export const roles: Role[] = [
  {
    org: "Institutional Shareholder Services (ISS Stoxx)",
    place: "Mumbai, India",
    title: "Analyst",
    dates: "Jul 2024 to Jul 2026",
    category: "Industry",
    bullets: [
      "Drove the Cyber Risk Score project by validating large scale datasets, analyzing API pipelines, and investigating data quality issues to deliver reliable risk analytics for global financial institutions.",
      "Improved accuracy and robustness through systematic data validation, anomaly investigation, and collaboration with analytics and engineering teams.",
      "Applied LLM techniques and prompt engineering in the Celsia project to verify application data against complex requirements and strengthen automated validation workflows.",
      "Developed Python automation tools for data processing, testing, validation, and internal analytics, which reduced manual effort and improved reproducibility.",
    ],
  },
  {
    org: "Institutional Shareholder Services (ISS Stoxx)",
    place: "Mumbai, India",
    title: "Development Intern",
    dates: "Jan 2024 to Jul 2024",
    category: "Industry",
    bullets: [
      "Strengthened backend processes and quality checks during the early stages of the Cyber Risk Score initiative, gaining experience with data pipelines, validation, APIs, and financial analytics systems.",
      "Supported development and testing to improve the reliability of data driven workflows and downstream analytical outputs.",
    ],
  },
  {
    org: "DeepCytes Cyber Labs",
    place: "Remote",
    title: "Cyber Research Intern",
    dates: "Jul 2023 to Dec 2023",
    category: "Research",
    bullets: [
      "Conducted cybersecurity research and produced analytical reports that supported threat intelligence strategies and the investigation of complex cyber risks.",
      "Analyzed emerging security threats and turned technical findings into structured insights for research and decision making.",
    ],
  },
  {
    org: "(n)Code Solutions, GNFC IT Division",
    place: "Gujarat, India",
    title: "Development Intern",
    dates: "Jun 2023 to Aug 2023",
    category: "Development",
    bullets: [
      "Designed and developed a government portal for agricultural schemes, which improved accessibility and usability for farmers and administrators.",
      "Optimized backend processes for scheme updates and structured information delivery.",
    ],
  },
  {
    org: "KJ Somaiya College of Engineering",
    place: "Mumbai, India",
    title: "Technical Intern, ArcGIS Division",
    dates: "Sep 2022 to Jun 2023",
    category: "Research",
    bullets: [
      "Built a satellite image classification model for vegetation mapping across the dryland and wetland regions of Mumbai, using geospatial data and deep learning.",
      "Analyzed spatial patterns and proposed environmental growth trends using geospatial modeling and image based classification.",
    ],
  },
  {
    org: "KJ Somaiya College of Engineering",
    place: "Mumbai, India",
    title: "Technical Intern, Image Processing Division",
    dates: "Aug 2022 to Apr 2023",
    category: "Research",
    bullets: [
      "Designed workflows that use thermal images to detect dust and glass defects in photovoltaic panels.",
      "Improved detection reliability through image preprocessing, feature analysis, and optimization of the image processing workflows.",
    ],
  },
  {
    org: "Maalvo MSME",
    place: "Remote",
    title: "ReactJS Development Intern",
    dates: "Sep 2021 to Jan 2022",
    category: "Development",
    bullets: [
      "Developed and deployed a scalable e-commerce web and mobile platform using ReactJS, HTML, CSS, and JavaScript.",
    ],
  },
  {
    org: "KJ Somaiya College of Engineering",
    place: "Mumbai, India",
    title: "Web Developer",
    dates: "Jul 2021 to Nov 2021",
    category: "Development",
    bullets: [
      "Developed a dynamic website connectivity graph with Bokeh that visualizes the network structure of approximately 150,000 URLs.",
    ],
  },
  {
    org: "Zebo.AI, Verzeo Edutech",
    place: "Remote",
    title: "Development Intern",
    dates: "Feb 2021 to Apr 2021",
    category: "Research",
    bullets: [
      "Implemented machine learning based facial recognition models using OpenCV and Haar Cascade classifiers.",
      "Investigated regional bias by developing classifiers for Indian and non Indian face detection.",
    ],
  },
];

export type Project = {
  title: string;
  tag: string;
  group: "Deep learning" | "Data and software";
  text: string;
  details: string[];
  stack: string[];
  link: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "Lung Cancer Detection from CT Scans",
    tag: "Medical imaging",
    group: "Deep learning",
    text: "Compared a hybrid of DenseNet201 and ResNet50 with EfficientNet B3 on four class CT data. EfficientNet B3 reached the best result at 94.29 percent test accuracy. This work became a Springer paper.",
    details: [
      "Developed and evaluated CNN models that classify lung cancer from CT scans, including a hybrid architecture that combines DenseNet201 and ResNet50 feature representations.",
      "Compared the hybrid with EfficientNet B3 using transfer learning across adenocarcinoma, large cell carcinoma, squamous cell carcinoma, and normal cases.",
      "EfficientNet B3 reached 94.29 percent test accuracy, with high precision and recall across the four classes.",
      "Studied generalization and class level performance in the context of medical image analysis and possible clinical decision support.",
    ],
    stack: ["PyTorch", "CNNs", "Transfer learning"],
    link: "https://github.com/Alekhya2002/Lung-Cancer-Detection-and-Classification",
  },
  {
    title: "LRP Detective",
    tag: "Explainable AI",
    group: "Deep learning",
    text: "A Layer-wise Relevance Propagation framework built on VGG16. It explains what the network looked at in images and in live video at more than 20 frames per second.",
    details: [
      "Built an explainability framework that combines Layer-wise Relevance Propagation with VGG16 to show which input pixels drive a CNN prediction.",
      "Implemented layer specific LRP rules and generated high resolution relevance heatmaps for static images and live video streams.",
      "Extended the framework toward real time explanations, reaching frame level relevance analysis at about 20 or more frames per second.",
      "Evaluated explanation quality with deletion and insertion AUC, parameter randomization sanity checks, runtime benchmarks, and out of distribution cases.",
      "Explored why interpretable networks matter in high stakes areas such as medical imaging, where trust and accountability depend on understanding model behavior.",
    ],
    stack: ["Explainability", "VGG16", "Real time"],
    link: "",
  },
  {
    title: "Swin Transformer for Robust Object Detection",
    tag: "Computer vision",
    group: "Deep learning",
    text: "Fine tuned a Swin Transformer on BDD100K and compared it with Faster R-CNN, YOLOv5, and DETR in day, night, fog, and rain. It reached 46.7 mAP at 0.5 intersection over union.",
    details: [
      "Fine tuned a Swin Transformer detection framework on the BDD100K autonomous driving dataset and compared it with Faster R-CNN, YOLOv5, and DETR.",
      "Evaluated robustness in daylight, night, fog, and rain using mAP, per class AP, inference speed, and computational complexity.",
      "Reached 46.7 mAP at 0.5 while keeping inference practical, which shows better robustness under difficult conditions.",
    ],
    stack: ["Object detection", "BDD100K", "Autonomous driving"],
    link: "",
  },
  {
    title: "Vegetation Cover Classifier",
    tag: "Geospatial deep learning",
    group: "Deep learning",
    text: "Used ArcGIS and deep learning to classify vegetation from satellite images across the dryland and wetland regions of Mumbai.",
    details: [
      "Built during my technical internship in the ArcGIS division at KJ Somaiya College of Engineering.",
      "Analyzed spatial patterns and proposed environmental growth trends using geospatial modeling.",
    ],
    stack: ["ArcGIS", "Deep learning", "Satellite imagery"],
    link: "",
  },
  {
    title: "Strike Lab",
    tag: "Quantitative finance",
    group: "Data and software",
    text: "An options analytics workbench that runs entirely in the browser. It prices options, solves implied volatility, builds a volatility surface, and stress tests multi-leg strategies with a Monte Carlo risk engine. 26 tests check the numerics against independent references.",
    details: [
      "Prices options with Black-Scholes-Merton, solves implied volatility, and computes the Greeks.",
      "Builds a volatility surface and lets you assemble multi-leg strategies, then stress tests them with a Monte Carlo risk engine that reports probability of profit, value at risk, and conditional value at risk.",
      "I directed the design and checked the math while an AI coding assistant wrote the implementation. The repository includes a build log that records what went wrong along the way.",
    ],
    stack: ["React", "TypeScript", "Black-Scholes", "Monte Carlo"],
    link: "https://github.com/Alekhya2002/strike-lab",
    demo: "https://alekhya2002.github.io/strike-lab/",
  },
  {
    title: "NHL Statistics Website",
    tag: "Databases, CIS 5500",
    group: "Data and software",
    text: "A hockey statistics website built by a team of four on NHL data. I set up the shared AWS RDS PostgreSQL database for the team.",
    details: [
      "Course project for CIS 5500, Database and Information Systems, at Penn.",
      "I set up the team's AWS RDS PostgreSQL instance and shared access with my teammates.",
    ],
    stack: ["PostgreSQL", "AWS RDS", "Team project"],
    link: "",
  },
  {
    title: "Dynamic Website Connectivity Graph",
    tag: "Data visualization",
    group: "Data and software",
    text: "An interactive Bokeh network visualization of the link structure across approximately 150,000 URLs.",
    details: [
      "Built while working as a web developer at KJ Somaiya College of Engineering.",
      "Lets a viewer explore how pages connect, which makes large web structures easier to analyze.",
    ],
    stack: ["Python", "Bokeh", "Network graphs"],
    link: "",
  },
  {
    title: "Celsia, LLM Validation",
    tag: "Work project, ISS Stoxx",
    group: "Data and software",
    text: "Applied LLM techniques and prompt engineering to verify application data against requirements and to automate validation workflows.",
    details: [
      "Part of my work as an Analyst at ISS Stoxx.",
      "The details of this project are internal, so I describe it at a high level here.",
    ],
    stack: ["LLMs", "Prompt engineering", "Validation"],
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
];

export const leadership = [
  { title: "Finance Head", place: "Penn Rangoli club", text: "I manage the finances of the club at Penn." },
  { title: "Class Representative", place: "Somaiya Vidyavihar University, all four years", text: "I coordinated between students and faculty and supported classmates with academic concerns." },
  { title: "Operations and Logistics Head, Alumni Cell", place: "KJ Somaiya College of Engineering", text: "I managed alumni engagement, events, networking, and public relations activities." },
  { title: "Joint Literary Head, Student Council", place: "KJ Somaiya College of Engineering", text: "I organized cultural events, publications, and social media content." },
  { title: "Operations Manager", place: "Dot Lit Media", text: "I coordinated team operations, performance reports, and workflows." },
  { title: "Community Service Director", place: "Rotaract Club", text: "I led community initiatives and service projects." },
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
  { group: "Programming and data", items: ["Python", "SQL", "R", "Java", "JavaScript", "React", "HTML and CSS", "Pandas", "NumPy", "PostgreSQL", "Databricks", "Streamlit", "Git", "Excel", "Power BI", "Tableau", "Bokeh", "ArcGIS", "Docker", "Kubernetes"] },
  { group: "LLMs and agents", items: ["Azure OpenAI", "Prompt engineering", "Multi-agent workflows", "Vector databases", "Text-to-SQL", "Structured JSON output parsing", "Evaluation"] },
  { group: "AI and machine learning", items: ["Machine learning", "Deep learning", "CNNs", "Transformers", "NLP", "Clustering", "Computer vision", "PyTorch", "TensorFlow", "Scikit-learn", "OpenCV"] },
  { group: "Research methods", items: ["Medical image analysis", "Explainable AI", "Layer-wise Relevance Propagation", "Transfer learning", "Model evaluation", "Statistical modeling"] },
];

export const beyond = [
  "Took part in several hackathons, including the Smart India Hackathon Kavach, where I worked on a C and C++ application that analyzes video of a house gate to detect theft.",
];
