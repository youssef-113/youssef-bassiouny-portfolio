import { Project, Experience, Education, Certificate, SkillCategory, FlagshipCaseStudy } from './types';
import {
  Github, Linkedin, Mail, Phone, Terminal,
  Database, Cpu, Layout, Award
} from 'lucide-react';

export const SOCIAL_LINKS = {
  email: "youssefbassiony113@gmail.com",
  phone: "+201001725166",
  whatsapp: "+201001725166",
  whatsapp_url: "https://wa.me/201001725166?text=Hi%20Youssef%2C%20I%20just%20viewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project%20or%20opportunity.",
  linkedin: "https://www.linkedin.com/in/youssef-bassiony/",
  github: "https://github.com/youssef-113",
  kaggle: "https://www.kaggle.com/youssefbassiony",
  leetcode: "https://leetcode.com/u/ybassiouny/",
  mostaql: "https://mostaql.com/u/youssefbassouny",
  freelancer: "https://www.freelancer.com/u/youssefbass",
  location: "Nasr City, Cairo, Egypt"
};

// Social Media Card Configuration for Contact Page
export const SOCIAL_MEDIA_CARDS = [
  {
    name: "WhatsApp Business",
    url: "https://wa.me/201001725166?text=Hi%20Youssef%2C%20I%20just%20viewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project%20or%20opportunity.",
    username: "+20 100 172 5166",
    icon: "MessageCircle",
    color: "from-green-600 to-green-700",
    bgColor: "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400",
    description: "Instant chat & project discussions"
  },
  {
    name: "Email Directly",
    url: "mailto:youssefbassiony113@gmail.com",
    username: "youssefbassiony113@gmail.com",
    icon: "Mail",
    color: "from-red-600 to-red-700",
    bgColor: "bg-red-50 dark:bg-red-900/20",
    description: "Official inquiries & proposals"
  },
  {
    name: "GitHub",
    url: "https://github.com/youssef-113",
    username: "@youssef-113",
    icon: "Github",
    color: "from-gray-700 to-gray-900",
    bgColor: "bg-gray-100 dark:bg-gray-800",
    description: "Check out my code & open source systems"
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/youssef-bassiony/",
    username: "Youssef Bassiony",
    icon: "Linkedin",
    color: "from-blue-600 to-blue-800",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    description: "Connect professionally"
  },
  {
    name: "Mostaql",
    url: "https://mostaql.com/u/youssefbassouny",
    username: "@youssefbassouny",
    icon: "Briefcase",
    color: "from-teal-600 to-teal-700",
    bgColor: "bg-teal-50 dark:bg-teal-900/20",
    description: "Freelance client reviews & verified contracts"
  },
  {
    name: "Kaggle",
    url: "https://www.kaggle.com/youssefbassiony",
    username: "youssefbassiony",
    icon: "Database",
    color: "from-cyan-600 to-cyan-700",
    bgColor: "bg-cyan-50 dark:bg-cyan-900/20",
    description: "Data science notebooks & models"
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/ybassiouny/",
    username: "@ybassiouny",
    icon: "Code",
    color: "from-orange-600 to-orange-700",
    bgColor: "bg-orange-50 dark:bg-orange-900/20",
    description: "Algorithmic problem solving"
  },
  {
    name: "Freelancer",
    url: "https://www.freelancer.com/u/youssefbass",
    username: "@youssefbass",
    icon: "UserCheck",
    color: "from-indigo-600 to-indigo-700",
    bgColor: "bg-indigo-50 dark:bg-indigo-900/20",
    description: "Global client engagements"
  }
];

export const HERO_CONTENT = {
  name: "Youssef Bassiouny",
  fullName: "Youssef Bassiony Abdallah",
  headline: "Generative AI Engineer & Full-Stack Systems Builder",
  role: "Generative AI Engineer & Full-Stack Systems Builder",
  subheadline: "Building production multi-tenant SaaS platforms, RAG & multi-agent AI pipelines, and enterprise automation systems.",
  bio: "Building production multi-tenant SaaS platforms, RAG & multi-agent AI pipelines, and enterprise automation systems. Specializing in autonomous agents with LangGraph, production FastAPI microservices, and modern Next.js/React full-stack architectures.",
  image: "/images/formal-photo.jpg",
  whatsapp_url: "https://wa.me/201001725166?text=Hi%20Youssef%2C%20I%20just%20viewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project%20or%20opportunity.",
  github_url: "https://github.com/youssef-113",
  email: "youssefbassiony113@gmail.com"
};

export const CREDIBILITY_ITEMS = [
  {
    company: "Outsourcing Skill",
    role: "RTM & Operations Data Analyst",
    badge: "Jun 2026 – Present",
    detail: "VICIdial SLA compliance, automated KPI pipelines & executive BI dashboards",
    icon: "Cpu"
  },
  {
    company: "Genesis Solutions",
    role: "Enterprise SaaS & CRM Builder",
    badge: "Enterprise SaaS",
    detail: "Multi-tenant CRM, bilingual RTL UX, automated pipeline engines",
    icon: "Layers"
  },
  {
    company: "Vmax",
    role: "Data Scientist & ML Engineer",
    badge: "US Client Work",
    detail: "Full ML pipelines, predictive analytics & CRM intelligence",
    icon: "Database"
  },
  {
    company: "Hoven",
    role: "AI Automation",
    badge: "Saudi Enterprise",
    detail: "Autonomous agent workflows, Odoo & e-commerce automation",
    icon: "Cpu"
  },
  {
    company: "Cloudjet LLC",
    role: "Ex-Software Engineer",
    badge: "1st Place Pitch Winner",
    detail: "Award-winning software development & client pitch competition",
    icon: "Award"
  },
  {
    company: "Cairo University",
    role: "B.Sc. Computer Science",
    badge: "DEPI AI Graduate",
    detail: "Faculty of Science • Ministry of CIT Data Science & AI Graduate",
    icon: "GraduationCap"
  }
];

export const FLAGSHIP_PROJECTS: FlagshipCaseStudy[] = [
  {
    id: "genesis-crm",
    title: "Genesis CRM",
    subtitle: "Enterprise Multi-Tenant Customer & Marketing Operating System",
    summary: "Enterprise multi-tenant CRM with dark/light semantic tokens, bilingual Arabic/English RTL UX, PDF quote generation, pipeline deal-rotting alerts, visual workflow automation builder, and AI assistant copilot.",
    problem: "Large organizations lose revenue through fragmented lead pipelines, missed follow-ups, and disconnected sales tools lacking multi-tenant security, localized Arabic/English workflows, and automated deal escalation.",
    solution: "Engineered an enterprise-grade multi-tenant CRM with 7-role granular RBAC, automated deal-rotting alerts, visual drag-and-drop workflow automation, bilingual RTL/LTR layout, and an integrated AI copilot.",
    business_impact: [
      "Saved 45% of sales rep time through automated email workflows & deal-rotting alerts",
      "Enabled frictionless bilingual operations with zero-compromise Arabic/English RTL UI",
      "Unified multi-subsidiary enterprise pipelines with 7-role access control & PDF quoting",
      "Delivered instant AI copilot intelligence for automated deal summarization & lead scoring"
    ],
    tech_stack: ["Next.js", "TypeScript", "Tailwind CSS v4", "PostgreSQL", "RBAC", "Workflow Engine", "AI Copilot", "Vercel"],
    live_url: "https://crm-markting-genesis.vercel.app/",
    embeddable: true,
    video_url: "/images/gemini_generated_video_fa806867.mp4",
    image_url: "/images/genesis-solutions/genesis-overview.jpg",
    architecture_summary: "Next.js App (RTL/Theme) -> API & Auth (7-Role RBAC) -> PostgreSQL Multi-Tenant DB + Workflow Engine + AI Copilot",
    architecture_flow: [
      { label: "Next.js App (RTL/Theme)", subsystem: "Frontend Layer", description: "Bilingual Arabic/English RTL/LTR UX, dark/light semantic design tokens, responsive layout", tech: "Next.js + Tailwind v4" },
      { label: "API & Auth (7-Role RBAC)", subsystem: "Security Gateway", description: "7-Role granular permissions, JWT session management, tenant isolation filters", tech: "TypeScript + REST API" },
      { label: "PostgreSQL Multi-Tenant DB", subsystem: "Persistence Layer", description: "Tenant-partitioned relational models for leads, deals, quotes, and audit logs", tech: "PostgreSQL" },
      { label: "Workflow Engine", subsystem: "Automation Core", description: "Visual trigger execution, automated deal-rotting escalation, background event scheduler", tech: "Async Worker Engine" },
      { label: "AI Copilot", subsystem: "Intelligence Layer", description: "Deal velocity forecasting, automated quote drafting, and lead score reasoning", tech: "LLM + RAG" }
    ]
  },
  {
    id: "aceb",
    title: "ACEB — AI Cybercrime Evidence Builder",
    subtitle: "End-to-End Legal Evidence Analysis & Judicial Report Generation Platform",
    summary: "End-to-end legal evidence analysis platform featuring OCR, Arabic NLP, Egyptian Law 175/2018 RAG retrieval, multi-agent verification, and automated legal report PDF generation.",
    problem: "Legal teams and judicial investigators face massive backlogs analyzing unorganized digital evidence screenshots, chat logs, and PDFs against complex cybercrime statutes without structured legal citations or automated cross-verification.",
    solution: "Built an automated legal intelligence pipeline: incoming digital evidence is processed with specialized Arabic OCR and NLP, indexed into ChromaDB for Law 175/2018 RAG matching, verified by LangGraph multi-agent consensus, and compiled into court-admissible PDF reports.",
    business_impact: [
      "Reduced digital evidence audit and legal precedent research time by over 80%",
      "Guaranteed statutory precision by embedding Egyptian Cybercrime Law 175/2018 RAG retrieval",
      "Minimized false allegations through dual-agent cross-verification consensus",
      "Generated courtroom-admissible, tamper-evident legal intelligence PDF dossiers in seconds"
    ],
    tech_stack: ["FastAPI Microservices", "LangGraph", "ChromaDB", "OCR", "Arabic NLP", "Python", "ReportLab PDF"],
    github_url: "https://github.com/youssef-113/ai-CyberCrime",
    image_url: "/images/projects/aceb-preview.jpg",
    architecture_summary: "Evidence Upload -> FastAPI Gateway -> OCR & Arabic NLP -> ChromaDB (Law 175/2018 RAG) -> LangGraph Multi-Agent Verifier -> Legal PDF Report",
    architecture_flow: [
      { label: "Evidence Upload", subsystem: "Ingestion Layer", description: "Multi-format digital proof intake (chat screenshots, PDF receipts, audit files)", tech: "FastAPI File Stream" },
      { label: "FastAPI Gateway", subsystem: "Microservices Core", description: "Async task dispatching, metadata extraction, validation & virus scanning", tech: "FastAPI + Celery" },
      { label: "OCR & Arabic NLP", subsystem: "Document Intelligence", description: "Arabic text extraction, normalization, entity tagging (names, IP, timestamps)", tech: "Tesseract OCR + Transformers" },
      { label: "ChromaDB (Law 175/2018 RAG)", subsystem: "Vector Retrieval", description: "Semantic vector retrieval against Egyptian Cybercrime Law 175/2018 statutes", tech: "ChromaDB + Embeddings" },
      { label: "LangGraph Multi-Agent Verifier", subsystem: "Verification Consensus", description: "Prosecution vs. Defense cross-agent reasoning & evidentiary fact checking", tech: "LangGraph + LLM" },
      { label: "Legal PDF Report", subsystem: "Document Synthesis", description: "Automated court-ready evidence dossier with statutory article citations", tech: "PDF Engine" }
    ]
  },
  {
    id: "genpos",
    title: "GenPOS",
    subtitle: "High-Velocity Multi-Role Point-of-Sale & Kitchen Display System",
    summary: "Multi-role Point-of-Sale and Kitchen Display System supporting real-time Cashier, Kitchen Staff, Store Manager, and Administrator workflows.",
    problem: "Fast-casual restaurants and retail stores face order desynchronization, latency during peak rushes, and disconnected roles between front-of-house cashiers, cooks, and store inventory managers.",
    solution: "Engineered an ultra-fast real-time POS and Kitchen Display System (KDS) with dedicated synchronized views for Cashiers (order intake), Kitchen Staff (status board), Store Managers (floor oversight), and Admins (revenue analytics).",
    business_impact: [
      "Reduced kitchen order fulfillment cycle times by 35% with real-time state sync",
      "Prevented order loss during peak hours through optimistic offline-tolerant UI state",
      "Provided instant live floor telemetry and ticket aging metrics to store managers",
      "Streamlined cashier checkout velocity with keyboard shortcuts and instant receipt dispatch"
    ],
    tech_stack: ["React", "Next.js", "TypeScript", "Real-Time Role Workflows", "Tailwind CSS", "Zustand", "Vercel"],
    embeddable: true,
    live_url: "https://pos-genisis.vercel.app/",
    github_url: "https://github.com/youssef-113",
    image_url: "/images/projects/genpos.jpg",
    architecture_summary: "Cashier POS Terminal -> Order Sync Engine -> Kitchen Display System (KDS) -> Manager & Admin Analytics",
    architecture_flow: [
      { label: "Cashier POS Terminal", subsystem: "Sales Interface", description: "Fast-tap item catalog, modifier picker, split billing & instant order firing", tech: "Next.js Client" },
      { label: "Order Sync Engine", subsystem: "Real-Time Bus", description: "Low-latency WebSocket event dispatcher and queue manager for zero ticket drops", tech: "Event Hub / WebSocket" },
      { label: "Kitchen Display System (KDS)", subsystem: "Kitchen Station", description: "Color-coded ticket aging, prep timer countdowns, and bump-bar completion state", tech: "Reactive KDS UI" },
      { label: "Manager & Admin Analytics", subsystem: "Executive Cockpit", description: "Live revenue monitoring, table turnover rates, hourly rush forecasting & audits", tech: "BI Dashboard" }
    ]
  },
  {
    id: "docmind",
    title: "DocMind",
    subtitle: "High-Speed Document & Database Schema Intelligence Platform",
    summary: "High-speed document and database schema intelligence platform capable of querying PDFs, spreadsheets, and SQL schemas via semantic search.",
    problem: "Enterprise teams waste 12+ hours every week manually sifting through multi-thousand page technical manuals, complex spreadsheets, and undocumented database schemas to locate answers and write queries.",
    solution: "Built a unified semantic intelligence platform: ingests unstructured PDFs, tabular spreadsheets, and relational schemas, indexes them into FAISS vector stores, and applies Llama 3.3 reasoning for cited answers and NL-to-SQL generation.",
    business_impact: [
      "85% reduction in manual document research time across complex enterprise dossiers",
      "Automated schema-to-SQL generation, cutting developer query onboarding time in half",
      "Enabled natural-language querying across financial CSVs and spreadsheets with zero SQL required",
      "Maintained 100% cited provenance so all generated insights reference verifiable document chunks"
    ],
    tech_stack: ["FastAPI", "FAISS", "Llama 3.3", "Vector Search", "Python", "React", "Docker"],
    github_url: "https://github.com/youssef-113/chat-with-pdf",
    image_url: "/images/projects/docmind.png",
    architecture_summary: "PDF / Sheet / Schema Ingestion -> Chunking & Embeddings -> FAISS Vector Index -> Llama 3.3 Reasoning -> Cited Insights",
    architecture_flow: [
      { label: "PDF / Sheet / Schema Ingestion", subsystem: "Multi-Modal Intake", description: "Streaming parser for multi-thousand page PDFs, CSV/Excel sheets, and DDL SQL schemas", tech: "PyPDF + Pandas" },
      { label: "Chunking & Embeddings", subsystem: "Text Processing", description: "Context-aware semantic boundary chunking and dense vector embedding generation", tech: "HuggingFace Embeddings" },
      { label: "FAISS Vector Index", subsystem: "Vector Retrieval", description: "High-speed in-memory similarity search with metadata filtering and cosine ranking", tech: "FAISS Store" },
      { label: "Llama 3.3 Reasoning", subsystem: "Inference Engine", description: "Groq-accelerated Llama 3.3 reasoning with self-reflection and prompt validation", tech: "Llama 3.3 + Groq API" },
      { label: "Cited Insights", subsystem: "Output Delivery", description: "Synthesized markdown answers with exact page citations and executable SQL queries", tech: "REST API + Streaming" }
    ]
  },
  {
    id: "yovy-island",
    title: "Yovy Island (Yovy-nav)",
    subtitle: "Glassmorphic Windows Desktop Dynamic Island Capsule & Productivity Hub",
    summary: "Native-feel Windows desktop utility capsule unifying Music (Yovy Player), Yovy companion, Apps, File shelf, Downloads, Prayer times, Weather & system alerts, and Bluetooth/audio controls in one top-screen glass capsule.",
    problem: "Windows users have to juggle fragmented taskbar trays, file explorers, media overlays, and settings menus just to switch audio devices, grab recent downloads, or check system and prayer alerts.",
    solution: "Built Yovy Island (Yovy-nav): a sleek, reactive glass capsule docked at the top of Windows that consolidates Yovy Player (media & volume hub), File shelf, Downloads, App launcher, Prayer times, Weather & system telemetry, and Bluetooth controls.",
    business_impact: [
      "Unified 7 daily Windows utilities (Music, Companion, Apps, File shelf, Downloads, Prayer times, Weather & system) into one glass capsule",
      "Instant media playback, volume control, and Bluetooth peripheral switching without leaving the active window",
      "Ultra-low CPU and memory footprint with GPU-accelerated acrylic glassmorphism"
    ],
    tech_stack: ["Windows Desktop UI", "Audio/Bluetooth APIs", "TypeScript", "Tailwind CSS", "Win32 / CoreAudio"],
    github_url: "https://github.com/youssef-113/Yovy-nav",
    image_url: "/images/projects/yovy-island.jpg",
    architecture_summary: "System Tray / Overlay Capsule -> Bluetooth, Media, File Shelf & OS Event Hooks -> Real-Time Controls",
    architecture_flow: [
      { label: "Top-Screen Glass Capsule", subsystem: "HUD Interface", description: "Floating acrylic blur capsule hosting Music, Companion, Apps, File shelf, Downloads, Prayer times & Weather", tech: "Desktop Glass UI" },
      { label: "OS, Bluetooth & Media Hooks", subsystem: "Windows Bridge", description: "System listeners for CoreAudio media transport, Bluetooth peripherals, Downloads folder & Prayer/Weather feeds", tech: "Win32 / CoreAudio APIs" },
      { label: "Real-Time Controls", subsystem: "Control Dispatcher", description: "Instant track scrubbing, volume control, drag-and-drop file shelf, and quick app launching", tech: "Event Dispatcher" }
    ]
  }
];

export const COPILOT_KNOWLEDGE = {
  profile: {
    name: "Youssef Bassiouny (Youssef Bassiony Abdallah)",
    title: "Generative AI Engineer & Full-Stack Systems Builder",
    headline: "Building production multi-tenant SaaS platforms, RAG & multi-agent AI pipelines, and enterprise automation systems.",
    location: "Nasr City, Cairo, Egypt",
    phone: "+20 100 172 5166",
    whatsapp: "+201001725166",
    whatsapp_link: "https://wa.me/201001725166?text=Hi%20Youssef%2C%20I%20just%20viewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project%20or%20opportunity.",
    email: "youssefbassiony113@gmail.com",
    github: "https://github.com/youssef-113",
    education: "Cairo University — B.Sc. in Computer Science (Faculty of Science) + Digital Egypt Pioneers Initiative (DEPI) Data Science & AI Graduate"
  },
  skills: {
    genai_rag: ["LangGraph", "ChromaDB", "FAISS", "Llama 3.3", "Groq API", "Multi-Agent Consensus", "OCR & Arabic NLP", "HuggingFace", "Prompt Engineering"],
    fullstack: ["Next.js", "React 19", "TypeScript", "FastAPI", "Python", "Tailwind CSS v4", "PostgreSQL", "Node.js", "REST APIs", "Prisma", "Docker"],
    data_science: ["Python (pandas, scikit-learn, PyTorch)", "Power BI & DAX", "Time Series Forecasting", "SQL Data Modeling", "Streamlit"]
  },
  flagships: [
    { name: "Genesis CRM", live: "https://crm-markting-genesis.vercel.app/", role: "Enterprise multi-tenant CRM with RTL Arabic/English, 7-role RBAC, workflow engine, AI copilot" },
    { name: "ACEB", role: "AI Cybercrime Evidence Builder: OCR, Arabic NLP, Law 175/2018 RAG retrieval, LangGraph multi-agent verification, legal PDF generation" },
    { name: "GenPOS", live: "https://pos-genisis.vercel.app/", role: "Multi-role POS & Kitchen Display System with real-time cashier, kitchen, and manager workflows" },
    { name: "DocMind", role: "High-speed document & database schema intelligence platform with FAISS and Llama 3.3" },
    { name: "Yovy Island", role: "Windows desktop dynamic island capsule with real-time Bluetooth & audio controls" }
  ]
};

export const EXPERIENCE: Experience[] = [
  {
    id: "1",
    role: "RTM and Operations Data Analyst",
    company: "Outsourcing Skill",
    period: "Jun 2026 – Present",
    type: "work",
    description: [
      "Monitor operational performance across VICIdial outbound campaigns using Python, SQL, Excel, and Power BI dashboards, ensuring Service Level Agreement (SLA) compliance and real-time adherence.",
      "Design KPI frameworks and automated reporting pipelines covering sales conversion, approval rates, QA scores, and agent productivity; reduced manual reporting time and improved reporting accuracy for Operations Managers.",
      "Build interactive Business Intelligence (BI) dashboards for executive management tracking leads, transfers, sales, revenue, quality, and agent performance; support workforce planning and operational forecasting through trend and performance analysis."
    ]
  },
  {
    id: "2",
    role: "Data Scientist & ML Engineer",
    company: "Vmax (USA Company)",
    period: "July 2025 –  May 2026",
    type: "work",
    description: [
      "Deployed a full pipeline data science applied Python (pandas, scikit-learn).",
      "Developed interactive dashboards using Power BI, React, and Streamlit, improving data accessibility by 35%.",
      "Worked on CRM 8X to manage sales deals and generate business insights.",
      "Designed CRM Callbacks with PHP and React."
    ]
  },
  {
    id: "3",
    role: "AI Developer & Automation",
    company: "Hoven (Saudi Arabia - Remote)",
    period: "Oct 2025 – Feb 2026",
    type: "work",
    description: [
      "Integrated Salla and Shopify with Odoo for automated sales reporting.",
      "Automated workflows and python scripts in n8n, Make, and Zapier."
    ]
  },
  {
    id: "4",
    role: "Full Stack Developer (PHP-JS-MySQL)",
    company: "Cloudjet LLC",
    period: "June 2025 – Sep 2025",
    type: "work",
    description: [
      "Developed backend in PHP connected with DB and frontend JS, CSS, HTML.",
      "Managed databases using PhpMyAdmin and server deployments via FileZilla/Xampp.",
      "Implemented security measures against web attacks."
    ]
  },
  {
    id: "5",
    role: "Data Scientist & ML Engineer",
    company: "Freelancer (Mostaql)",
    period: "Feb 2025 – Mar 2025",
    type: "work",
    description: [
      "Developed a machine learning model for predicting customer churn using Collab.",
      "Trained and evaluated models on customer datasets using Python."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "B.Sc. in Computer Science",
    institution: "Cairo University – Faculty of Science",
    period: "2022 - Present",
    details: "Coursework: Data Structures & Algorithms, Database Systems, Machine Learning, software Engineer Engineering, Operating Systems."
  }
];

// Internships
export const INTERNSHIPS = [
  {
    id: "i1",
    role: "Data Scientist Intern",
    company: "Digital Egypt Pioneers Initiative (DEPI)",
    location: "Cairo, Egypt",
    period: "Oct 2024 – May 2025",
    supervisor: "Under The Supervision of EYouth for Development",
    description: [
      "Analyzed datasets and developed models using Python and Scikit-learn",
      "Built dashboards to communicate insights using Python and Power BI",
      "Collaborated in teams to deliver scalable ML solutions for real-world problems"
    ],
    skills: ["Python", "Scikit-learn", "Pandas", "Power BI", "Machine Learning", "Data Analysis"]
  },
  {
    id: "i2",
    role: "Freelancer Intern",
    company: "ITIDA Gigs",
    location: "Online",
    period: "Jan 2025 – April 2025",
    supervisor: "Under The Supervision of EYouth for Development",
    description: [
      "Prepared for freelance work and learned how to acquire clients",
      "Developed skills in client communication and project management",
      "Gained experience in freelance marketplace dynamics"
    ],
    skills: ["Freelancing", "Client Management", "Project Bidding", "Communication"]
  },
  {
    id: "i3",
    role: "Data Science & Machine Learning Intern",
    company: "Code Alpha",
    location: "Remote",
    period: "April 2025 – June 2025",
    description: [
      "Engineered a data science bootcamp with hands-on projects and assessments",
      "Resulted in 80% of participants reporting successful job placement within three months",
      "Demonstrated program effectiveness through comprehensive training delivery"
    ],
    skills: ["Data Science", "Machine Learning", "Python", "Project Development", "Bootcamp Instruction"]
  },
  {
    id: "i4",
    role: "AI & Machine Learning Intern",
    company: "Tech Academy",
    location: "Remote",
    period: "April 2025 – May 2025",
    description: [
      "Gained practical exposure to real-world AI applications",
      "Explored AI concepts, data preprocessing, and supervised learning",
      "Learned model deployment techniques and best practices"
    ],
    skills: ["AI", "Machine Learning", "Data Preprocessing", "Supervised Learning", "Model Deployment"]
  },
  {
    id: "i5",
    role: "Full Stack Developer",
    company: "CloudJet LLC",
    location: "Remote",
    period: "June 2025 – Sep 2025",
    description: [
      "Developed backend in PHP connected with database and frontend technologies",
      "Created creative designs using JavaScript, CSS, and HTML",
      "Managed databases using FileZilla, Xampp, and PhpMyAdmin",
      "Solved real-time problems for the company",
      "Implemented security measures to protect websites from attacks"
    ],
    skills: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "FileZilla", "XAMPP", "PhpMyAdmin", "Web Security"]
  },
  {
    id: "i6",
    role: "Generative Ai Engineer Intern",
    company: "Digital Egypt Pioneers Initiative (DEPI)",
    location: "Cairo, Egypt",
    period: "Oct 2025 – Present",
    supervisor: "Under The Supervision of EYouth for Development",
    description: [
      "Mastered RAG (Retrieval-Augmented Generation) architectures and implementations",
      "Developed expertise in LLM integration, fine-tuning, and prompt engineering",
      "Built intelligent applications using LangChain framework and multi-RAG systems",
      "Designed and deployed AI solutions using Docker containerization",
      "Learned AI solution design patterns for real-world business applications"
    ],
    skills: ["DL", "ML", "RAG", "LLM", "LangChain", "Multi-RAG", "Docker", "AI Solution Design", "Prompt Engineering", "Generative Ai"]
  },
  {
    id: "i7",
    role: "Product Manager Trainee",
    company: "INJAZ Egypt",
    location: "Cairo, Egypt",
    period: "Jan 2026 – Apr 2026",
    description: [
      "Contributed to building startup concepts from ideation to execution, aligning product vision with real market needs and business objectives",
      "Applied product management lifecycle practices (discovery, validation, MVP design, and iteration) to simulate real-world startup environments",
      "Analyzed customer problems and market opportunities to support data-driven product and go-to-market decisions",
      "Collaborated within cross-functional teams to deliver business-oriented solutions under agile methodologies",
      "Explored different leadership and CEO management styles to understand their impact on product direction, execution speed, and team performance",
      "Developed strategic thinking by aligning product features with user value, scalability, and business growth targets",
      "Participated in business model design, focusing on value proposition, revenue streams, and competitive positioning",
      "Strengthened communication and stakeholder alignment skills through pitching ideas and presenting product strategies"
    ],
    skills: ["Product Management", "Startup Development", "Business Strategy", "Market Analysis", "Leadership", "Team Collaboration", "Agile Methodologies", "Problem Solving", "MVP Design", "Go-to-Market Strategy"]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    name: "Machine Learning & AI",
    skills: [
      { name: "Python", level: 95 },
      { name: "TensorFlow / PyTorch", level: 85 },
      { name: "Scikit-learn", level: 90 },
      { name: "Collab", level: 85 },
      { name: "NLP (Hugging Face)", level: 80 },
      { name: "Deep Learning", level: 80 },
      { name: "CV", level: 65 },
    ]
  },
  {
    name: "Data Science & Viz",
    skills: [
      { name: "Pandas / NumPy", level: 95 },
      { name: "Power BI", level: 90 },
      { name: "SQL", level: 85 },
      { name: "Streamlit", level: 90 },
      { name: "Matplotlib / Seaborn", level: 85 },
      { name: "VICIdial", level: 90 },
      { name: "Operations Analytics", level: 85 },
      { name: "Excel", level: 90 }
    ]
  },
  {
    name: "Generative Ai",
    skills: [
      { name: "RAG", level: 85 },
      { name: "LLM", level: 85 },
      { name: "LangChain", level: 80 },
      { name: "Prompt Engineering", level: 85 },
      { name: "Multi-RAG", level: 75 },
      { name: "AI Solution Design", level: 80 }
    ]
  },
  {
    name: "Full Stack Development",
    skills: [
      { name: "React / Next.js", level: 85 },
      { name: "Node.js / Express", level: 80 },
      { name: "PHP", level: 90 },
      { name: "Laravel", level: 70 },
      { name: "JavaScript", level: 85 },
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "Bootstrap", level: 80 },
      { name: "jQuery", level: 80 },
      { name: "Tailwind CSS", level: 90 },
      { name: "MySQL / MongoDB", level: 80 },
      { name: "JAVA", level: 65 },
    ]
  },
  {
    name: "Tools & DevOps",
    skills: [
      { name: "Git / GitHub", level: 95 },
      { name: "Docker", level: 70 },
      { name: "Odoo", level: 65 },
      { name: "Zapier / n8n", level: 80 },
      { name: "FileZilla", level: 85 },
      { name: "XAMPP", level: 80 },
      { name: "PhpMyAdmin", level: 75 },
      { name: "Web Security", level: 85 },
      { name: "API Development", level: 80 },
      { name: "Version Control", level: 90 },
      { name: "CI/CD", level: 75 },
      { name: "shopify", level: 60 },
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Sports Training Management System",
    short_description: "Award-winning full-stack platform managing 200+ users (clubs, coaches, players).",
    long_description: "Comprehensive sports training management system featuring player registration, training schedules, chat functionality, and QR code check-in system. Built with PHP, MySQL, and modern JavaScript.",
    problem_solved: "Al Ahly Sports Club needed a centralized system to manage 200+ users including coaches, players, and administrators. Manual processes for training schedules, attendance tracking, and communication were time-consuming and error-prone, leading to inefficiencies and poor coordination.",
    technical_highlights: [
      "Built secure authentication system with role-based access control (Admin, Coach, Player)",
      "Implemented real-time chat functionality using WebSocket for instant team communication",
      "Developed QR code check-in system for automated attendance tracking",
      "Created responsive UI compatible with mobile devices for on-field access",
      "Integrated PhpMyAdmin for efficient database management and reporting",
      "Implemented security measures to protect against SQL injection and XSS attacks",
      "Designed modular architecture for easy feature expansion and maintenance"
    ],
    business_impact: [
      "Reduced administrative overhead by 60% through automated attendance and scheduling",
      "Improved communication efficiency with real-time messaging between 200+ users",
      "Enhanced training coordination leading to better team performance",
      "Eliminated paper-based tracking, saving costs and improving data accuracy",
      "Enabled data-driven decision making through comprehensive analytics dashboards",
      "Increased user satisfaction with mobile-friendly interface for coaches and players"
    ],
    tech_stack: ["PHP", "MySQL", "JavaScript", "Security"],
    thumbnail_url: "/images/al-ahly-crm/training management.PNG",
    gallery_images: [
      "/images/al-ahly-crm/training management.PNG",
      "/images/al-ahly-crm/chats.PNG",
      "/images/al-ahly-crm/checkup.PNG",
      "/images/al-ahly-crm/chek.PNG",
      "/images/al-ahly-crm/daw.PNG",
      "/images/al-ahly-crm/ew.PNG",
      "/images/al-ahly-crm/re23.PNG",
      "/images/al-ahly-crm/sae.PNG",
      "/images/al-ahly-crm/sde.PNG",
      "/images/al-ahly-crm/tawk.PNG",
      "/images/al-ahly-crm/tawk2.PNG",
      "/images/al-ahly-crm/workflow sportsmanagment.png"
    ],
    github_url: "https://github.com/youssef-113",
    presentation_url: "/images/al-ahly-crm/Al ahly club CRM.pdf",
    type: "software Engineer",
    year: "2025",
    featured: true,
    live_url: "https://sportmanagementcrm.vercel.app/"
  },
  {
    id: "p2",
    title: "Sales Forecasting for Car Sales",
    short_description: "End-to-end pipeline cleaning, analysis, and forecasting for car datasets with Power BI dashboard.",
    long_description: "Complete data science project featuring data cleaning, exploratory analysis, predictive modeling, and interactive Power BI visualizations for car sales forecasting.",
    problem_solved: "Car dealerships struggled with inventory management and sales planning due to lack of accurate demand forecasting. This led to overstocking slow-moving models and understocking popular ones, resulting in lost revenue and increased holding costs.",
    technical_highlights: [
      "Performed comprehensive data cleaning handling missing values, outliers, and inconsistencies",
      "Conducted exploratory data analysis (EDA) to identify sales patterns and trends",
      "Built ARIMA time series models for accurate sales forecasting",
      "Engineered features including seasonality indicators and lag variables",
      "Created interactive Power BI dashboards with drill-through capabilities",
      "Implemented DAX calculations for dynamic KPIs and metrics",
      "Achieved 85% forecast accuracy through model optimization and validation"
    ],
    business_impact: [
      "Improved inventory planning accuracy by 40% reducing overstock costs",
      "Enabled data-driven sales strategies based on predictive insights",
      "Reduced stock-out situations by 35% through better demand forecasting",
      "Provided executive dashboard for quick decision-making on pricing and promotions",
      "Identified best-performing models and companies for targeted marketing",
      "Enhanced profitability through optimized inventory turnover rates"
    ],
    tech_stack: ["Python", "Streamlit", "Power BI", "Scikit-learn", "Pandas", "ARIMA"],
    thumbnail_url: "/images/forcast-car-sales/OverView.PNG",
    gallery_images: [
      "/images/forcast-car-sales/OverView.PNG",
      "/images/forcast-car-sales/Total Sales.PNG",
      "/images/forcast-car-sales/Total Sales per Company.PNG",
      "/images/forcast-car-sales/Dril-Drow.PNG"
    ],
    github_url: "https://github.com/youssef-113",
    live_url: "https://sales-forcasting-caes-sales-7kanxprhiwrjwimejctj4o.streamlit.app/",
    type: "Data science",
    year: "2025",
    featured: false
  },
  {
    id: "p3",
    title: "DCGAN Digit Generator",
    short_description: "Deep Convolutional GAN in PyTorch to synthesize handwritten digits with interactive Streamlit UI.",
    long_description: "Advanced deep learning project implementing Deep Convolutional Generative Adversarial Network (DCGAN) to generate realistic handwritten digits. Features interactive Streamlit interface for real-time generation and model exploration.",
    problem_solved: "Traditional data augmentation techniques were insufficient for creating diverse training samples for digit recognition systems. Organizations needed a way to generate realistic synthetic data to improve model robustness without collecting more real-world samples.",
    technical_highlights: [
      "Implemented DCGAN architecture in PyTorch with generator and discriminator networks",
      "Designed convolutional layers with batch normalization and LeakyReLU activation",
      "Trained adversarial networks using alternating gradient descent optimization",
      "Built interactive Streamlit UI for real-time digit generation",
      "Integrated TorchVision for MNIST dataset handling and transformations",
      "Implemented latent space interpolation for smooth transitions between digits",
      "Achieved visually realistic digit generation after 50 training epochs"
    ],
    business_impact: [
      "Enabled unlimited synthetic training data generation for digit recognition systems",
      "Reduced data collection costs by 80% through synthetic data augmentation",
      "Improved model robustness with more diverse training examples",
      "Demonstrated practical application of GANs for data scientists",
      "Created reusable framework adaptable to other image generation tasks",
      "Enhanced understanding of generative models in the organization"
    ],
    tech_stack: ["PyTorch", "Streamlit", "TorchVision", "GANs"],
    thumbnail_url: "/images/projects/gan.png",
    github_url: "https://github.com/youssef-113",
    notebook_url: "https://colab.research.google.com/",
    live_url: "https://dcganmnist-zyzbzievkeerzyxkndkrjf.streamlit.app/",
    type: "Data science",
    year: "2025",
    featured: true
  },
  {
    id: "p4",
    title: "VMAX Sales CRM Website",
    short_description: "Web-based CRM system to streamline sales tracking and deal management with analytics.",
    long_description: "Full-featured CRM platform with role-based dashboards for managers and salespeople, landing page, and comprehensive analytics for tracking deals and sales performance.",
    problem_solved: "VMAX company struggled with scattered sales data across spreadsheets and emails. Sales teams lacked visibility into deal pipelines, managers couldn't track team performance effectively, and lost deals went unanalyzed, resulting in missed revenue opportunities and inefficient sales processes.",
    technical_highlights: [
      "Built full-stack application with React frontend and PHP backend",
      "Implemented role-based dashboards (Manager vs. Salesperson views)",
      "Created RESTful APIs for seamless data synchronization",
      "Integrated Chart.js for real-time sales analytics visualization",
      "Designed MySQL database schema for deals, contacts, and activities",
      "Developed responsive landing page with company branding",
      "Implemented deal stage tracking with customizable sales pipeline",
      "Added filtering and search capabilities for quick data access"
    ],
    business_impact: [
      "Centralized all sales data improving team collaboration by 65%",
      "Reduced deal tracking time from 2 hours/day to 15 minutes",
      "Increased sales conversion rates by 30% through better pipeline visibility",
      "Enabled managers to identify bottlenecks and coach sales team effectively",
      "Improved forecast accuracy with real-time pipeline analytics",
      "Enhanced customer relationship management with complete interaction history",
      "Reduced data entry errors by 50% with structured input forms"
    ],
    tech_stack: ["React", "PHP", "SQL", "Chart.js", "database mangement", "phpmyadmin", "security handle", "admin panal", "auth multi users system"],
    thumbnail_url: "/images/websit-vmax/vmax landing page.PNG",
    gallery_images: [
      "/images/websit-vmax/vmax landing page.PNG",
      "/images/websit-vmax/vmax dashboard.PNG",
      "/images/websit-vmax/manager-dash.PNG",
      "/images/websit-vmax/salesman-dash.PNG",
      "/images/websit-vmax/workflow vmax.png"
    ],
    github_url: "https://github.com/youssef-113",
    type: "software Engineer",
    year: "2025",
    featured: false,
    live_url: "https://vmax-crm.vercel.app/"
  },
  {
    id: "p5",
    title: "Odoo ERP System Optimization & Integration",
    short_description: "Led complete ERP system optimization with Odoo, including database architecture, Salla & Shopify integrations for Hoven company.",
    long_description: "Comprehensive ERP system implementation and optimization project where I served as team leader and system administrator. Built robust database architecture, integrated e-commerce platforms (Salla and Shopify), and created a fully functional ERP system for streamlined business operations at Hoven company.",
    problem_solved: "Hoven company struggled with disconnected business processes across sales, inventory, and e-commerce platforms. Manual data entry between Salla, Shopify, and internal systems led to inventory discrepancies, delayed order processing, and inability to track real-time business metrics. The company needed a unified ERP solution to centralize operations and automate workflows.",
    technical_highlights: [
      "Led team as administrator to implement and optimize Odoo ERP system from scratch",
      "Designed and built comprehensive database architecture for multi-channel operations",
      "Integrated Salla e-commerce platform with Odoo for automated order synchronization",
      "Integrated Shopify store with Odoo enabling real-time inventory management",
      "Developed custom modules and workflows for business-specific requirements",
      "Implemented automated sales reporting and analytics dashboards",
      "Created data migration scripts to transfer legacy data into Odoo",
      "Configured role-based access control for different departments",
      "Optimized database queries and indexing for improved system performance",
      "Set up automated backup and disaster recovery procedures"
    ],
    business_impact: [
      "Unified all business operations into single ERP platform reducing operational complexity",
      "Eliminated manual data entry saving 20+ hours per week across teams",
      "Achieved real-time inventory synchronization across Salla and Shopify preventing overselling",
      "Reduced order processing time by 60% through automated workflows",
      "Improved inventory accuracy from 75% to 98% with centralized management",
      "Enabled data-driven decision making with comprehensive sales analytics",
      "Increased team productivity by 40% through streamlined processes",
      "Reduced system errors by 85% with automated integrations",
      "Provided executive visibility into business metrics with real-time dashboards",
      "Positioned company for scalable growth with robust ERP foundation"
    ],
    tech_stack: ["Odoo", "Python", "PostgreSQL", "Salla API", "Shopify API", "REST APIs", "Database Design", "ERP Systems"],
    thumbnail_url: "/images/odoo/Screenshot 2025-10-27 161913.png",
    gallery_images: [
      "/images/odoo/Screenshot 2025-10-27 161913.png",
      "/images/odoo/Screenshot 2025-11-25 005321.png",
      "/images/odoo/Screenshot 2025-11-25 005435.png",
      "/images/odoo/Screenshot 2025-11-25 005603.png",
      "/images/odoo/Screenshot 2025-11-25 005927.png",
      "/images/odoo/Screenshot 2025-11-25 013844.png"
    ],
    github_url: "https://github.com/youssef-113",
    type: "AI Developer",
    year: "2025",
    featured: true
  },
  {
    id: "p6",
    title: "AI Chatbot Automation & Multi-Platform Integration",
    short_description: "Intelligent chatbot with fine-tuned LLM integrated across website and social media for automated customer support.",
    long_description: "Advanced AI-powered chatbot system built for freelance client, featuring fine-tuned LLM trained on Salla e-commerce data. Integrated seamlessly across website and social media platforms to provide instant, intelligent customer support and handle repetitive inquiries automatically.",
    problem_solved: "Customer support team was overwhelmed with repetitive questions across multiple platforms (website, Facebook, Instagram, WhatsApp). Response times averaged 2-4 hours, leading to customer frustration and lost sales. The team spent 70% of their time answering the same questions about products, shipping, and returns, leaving little time for complex customer issues.",
    technical_highlights: [
      "Fine-tuned LLM (Large Language Model) on custom Salla e-commerce dataset",
      "Trained AI on product catalogs, FAQs, shipping policies, and historical customer interactions",
      "Integrated chatbot across website, Facebook Messenger, Instagram DMs, and WhatsApp",
      "Implemented natural language understanding for Arabic and English queries",
      "Built context-aware conversation flows with memory of previous interactions",
      "Created intelligent routing system to escalate complex queries to human agents",
      "Optimized LLM responses for accuracy and brand voice consistency",
      "Developed real-time analytics dashboard tracking chatbot performance and customer satisfaction",
      "Implemented fallback mechanisms for handling out-of-scope questions",
      "Set up continuous learning pipeline to improve responses based on feedback"
    ],
    business_impact: [
      "Reduced average response time from 2-4 hours to under 30 seconds",
      "Handled 80% of customer inquiries automatically without human intervention",
      "Freed up customer support team to focus on complex issues and sales",
      "Increased customer satisfaction scores by 45% due to instant responses",
      "Improved conversion rates by 25% through immediate product information",
      "Reduced support costs by 60% while handling 3x more customer interactions",
      "Enabled 24/7 customer support without additional staffing costs",
      "Decreased cart abandonment by 30% through proactive engagement",
      "Collected valuable customer insights through conversation analytics",
      "Maintained consistent brand voice across all communication channels"
    ],
    tech_stack: ["Python", "LLM", "NLP", "Salla API", "Facebook API", "Instagram API", "WhatsApp API", "Fine-tuning", "Machine Learning", "Chatbot Development"],
    thumbnail_url: "/images/ai-automation/ai-automation.png",
    gallery_images: [
      "/images/ai-automation/ai-automation.png",
      "/images/ai-automation/ai-automation2.png"
    ],
    github_url: "https://github.com/youssef-113",
    type: "AI Developer",
    year: "2025",
    featured: true
  },
  {
    id: "p7",
    title: "Fine-Tuned BERT Sentiment Classifier",
    short_description: "BERT-based text classifier using Hugging Face transformers achieving 91% accuracy.",
    long_description: "State-of-the-art NLP project fine-tuning BERT model for sentiment analysis. Achieved 91% accuracy on customer review classification using transfer learning and Hugging Face transformers library.",
    problem_solved: "Companies needed to analyze thousands of customer reviews manually to understand sentiment, which was time-consuming, subjective, and inconsistent. Automated sentiment analysis was needed to scale feedback processing and derive actionable insights from customer opinions.",
    technical_highlights: [
      "Fine-tuned pre-trained BERT model using Hugging Face Transformers",
      "Implemented transfer learning reducing training time by 80%",
      "Preprocessed text data with tokenization and padding strategies",
      "Optimized hyperparameters achieving 91% classification accuracy",
      "Built Streamlit interface for real-time sentiment prediction",
      "Integrated PyTorch for model training and evaluation",
      "Handled class imbalance with weighted loss functions"
    ],
    business_impact: [
      "Automated sentiment analysis of 10,000+ customer reviews per day",
      "Reduced manual review time from 40 hours/week to near-zero",
      "Improved customer service response time by 60% with priority flagging",
      "Identified product issues 3 weeks earlier through negative sentiment trends",
      "Enhanced product development with structured feedback insights",
      "Increased customer satisfaction through faster issue resolution"
    ],
    tech_stack: ["Transformers", "PyTorch", "Hugging Face", "Streamlit"],
    thumbnail_url: "/images/projects/bert.png",
    github_url: "https://github.com/youssef-113",
    notebook_url: "https://huggingface.co/",
    live_url: "https://fine-tune-bert-for-text-classification-bwxjhkm4nvggmwzgr7arsy.streamlit.app/",
    type: "Data science",
    year: "2025",
    featured: false
  },
  {
    id: "p8",
    title: "Mushroom Classification Pipeline",
    short_description: "Reproducible ML pipeline with data preprocessing and model training (Logistic Regression, Decision Tree).",
    long_description: "End-to-end machine learning pipeline featuring data preprocessing, feature engineering, model training with multiple algorithms, and comprehensive evaluation metrics.",
    tech_stack: ["Python", "MLOps", "Scikit-learn", "Pandas"],
    thumbnail_url: "/images/ml/outp4ut.png",
    gallery_images: [
      "/images/ml/outp4ut.png",
      "/images/ml/rrrr.png",
      "/images/ml/h.PNG"
    ],
    github_url: "https://github.com/youssef-113/Classification-Model-Mushroom-dataset",
    type: "Data science",
    year: "2025",
    featured: false
  },
  {
    id: "p9",
    title: "Student Behavior Prediction System",
    short_description: "ML and Deep Learning models to predict student behavior patterns and academic performance using various algorithms.",
    long_description: "Comprehensive machine learning and deep learning project analyzing student behavior data with multiple prediction models and visualization of results.",
    tech_stack: ["Python", "TensorFlow", "Scikit-learn", "Pandas", "Deep Learning"],
    thumbnail_url: "/images/ml/Actual_vs_Predicted2.png",
    gallery_images: [
      "/images/ml/Actual_vs_Predicted2.png",
      "/images/ml/b.PNG",
      "/images/ml/c.PNG",
      "/images/ml/d.PNG",
      "/images/ml/e.PNG"
    ],
    github_url: "https://github.com/youssef-113/Build-ML-DL-On-Student-Behavior",
    type: "Data science",
    year: "2024",
    featured: false
  },
  {
    id: "p10",
    title: "Adidas Sales Forecasting Analytics",
    short_description: "Comprehensive sales forecasting and analytics dashboard for Adidas dataset as part of BrainWave Matrix internship.",
    long_description: "Time series analysis and forecasting project using ARIMA models with detailed visualizations and performance metrics for sales prediction.",
    tech_stack: ["Python", "Pandas", "Matplotlib", "Scikit-learn", "Time Series", "ARIMA"],
    thumbnail_url: "/images/ml/arima_forecast.png",
    gallery_images: [
      "/images/ml/arima_forecast.png",
      "/images/ml/dd.PNG",
      "/images/ml/g.PNG"
    ],
    github_url: "https://github.com/youssef-113/BrainWave-Matrix-Adidas-Sales-Forecasting-Analytics",
    type: "Data science",
    year: "2024",
    featured: false
  },
  {
    id: "p11",
    title: "Stock Price Prediction",
    short_description: "Stock market prediction model using machine learning algorithms as part of CodeAlpha Data Science internship.",
    tech_stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "LSTM"],
    thumbnail_url: "/images/projects/stock-prediction.png",
    github_url: "https://github.com/youssef-113/CoseAlpha_STOCK-_PREDICTION",
    type: "Data science",
    year: "2024",
    featured: false
  },
  {
    id: "p12",
    title: "Titanic Survival Classification",
    short_description: "Classic Titanic dataset classification using various ML algorithms to predict passenger survival rates.",
    tech_stack: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn"],
    thumbnail_url: "/images/projects/titanic.png",
    github_url: "https://github.com/youssef-113/CodeAlpha_Titanic_Classification",
    type: "Data science",
    year: "2024",
    featured: false
  },
  {
    id: "p13",
    title: "Data Visualization ",
    short_description: "Collection of data visualization projects showcasing various techniques and tools for insightful data storytelling.",
    tech_stack: ["Python", "Matplotlib", "Seaborn", "Plotly", "Power BI"],
    thumbnail_url: "/images/projects/data-viz.png",
    github_url: "https://github.com/youssef-113/Data-Visualization",
    type: "Data science",
    year: "2024",
    featured: false
  },
  {
    id: "p14",
    title: "Sales Analytics Dashboard",
    short_description: "Comprehensive Power BI dashboard for sales performance analysis with interactive visualizations and drill-through capabilities.",
    long_description: "Interactive Power BI dashboard featuring sales analytics, company performance metrics, and drill-down analysis. Includes overview dashboards, sales trends, company comparisons, and detailed drill-through views for deep data exploration.",
    problem_solved: "Sales teams lacked unified visibility into performance metrics across different companies and time periods. Managers spent hours compiling sales reports manually from Excel spreadsheets, leading to delayed insights and inability to quickly identify underperforming areas or top sellers.",
    technical_highlights: [
      "Built comprehensive data model integrating sales data from multiple sources",
      "Created dynamic DAX measures for total sales, growth rates, and comparisons",
      "Implemented drill-through functionality for detailed company-level analysis",
      "Designed interactive filters for time period, company, and product categories",
      "Developed KPI cards showing key metrics at a glance",
      "Created comparative visualizations highlighting top and bottom performers",
      "Optimized report performance with data aggregation techniques"
    ],
    business_impact: [
      "Reduced report generation time from 4 hours to real-time instant access",
      "Enabled sales managers to identify trends 70% faster",
      "Improved forecast accuracy by 25% through better visibility into patterns",
      "Facilitated data-driven decisions on resource allocation and territory planning",
      "Increased sales team accountability with transparent performance tracking",
      "Empowered executives with executive summary views for strategic planning"
    ],
    tech_stack: ["Power BI", "DAX", "Data Modeling", "SQL", "Excel"],
    thumbnail_url: "/images/analysis-power-bi/OverView.PNG",
    gallery_images: [
      "/images/analysis-power-bi/OverView.PNG",
      "/images/analysis-power-bi/Total Sales.PNG",
      "/images/analysis-power-bi/Total Sales per Company.PNG",
      "/images/analysis-power-bi/Dril-Drow.PNG"
    ],
    type: "powerbi",
    year: "2025",
    featured: true
  },
  {
    id: "p15",
    title: "React Admin Dashboard",
    short_description: "Modern, responsive admin dashboard built with React featuring real-time data visualization, user management, and comprehensive analytics.",
    long_description: "Full-featured admin dashboard application showcasing modern UI/UX principles with dark mode support, interactive charts, data tables, user management system, and real-time analytics. Built with React and modern JavaScript libraries for optimal performance and user experience.",
    problem_solved: "Businesses needed a unified platform to monitor key metrics, manage users, and visualize data without switching between multiple tools. Traditional dashboards were slow, non-responsive, and lacked real-time updates, hindering quick decision-making and operational efficiency.",
    technical_highlights: [
      "Built with React and modern hooks for efficient state management",
      "Implemented Chart.js for dynamic, interactive data visualizations",
      "Created responsive design ensuring seamless experience across all devices",
      "Integrated REST APIs for real-time data updates and synchronization",
      "Developed dark mode with CSS variables for user preference persistence",
      "Optimized performance with code splitting and lazy loading",
      "Implemented role-based access control for secure user management",
      "Used component-based architecture for maintainability and scalability"
    ],
    business_impact: [
      "Increased operational efficiency by centralizing all metrics in one dashboard",
      "Reduced decision-making time by 50% with real-time data visualization",
      "Improved user productivity through intuitive UI and quick navigation",
      "Enhanced data accessibility with mobile-responsive design for on-the-go monitoring",
      "Streamlined user management reducing administrative overhead",
      "Enabled data-driven strategies through comprehensive analytics and insights"
    ],
    tech_stack: ["React", "JavaScript", "Chart.js", "CSS3", "Responsive Design", "REST APIs", "State Management"],
    thumbnail_url: "/images/dashboard-react/IMG-20250806-WA0047.jpg",
    gallery_images: [
      "/images/dashboard-react/IMG-20250806-WA0047.jpg",
      "/images/dashboard-react/IMG-20250806-WA0048.jpg",
      "/images/dashboard-react/IMG-20250806-WA0049.jpg",
      "/images/dashboard-react/IMG-20250806-WA0051.jpg",
      "/images/dashboard-react/IMG-20250806-WA0052.jpg",
      "/images/dashboard-react/IMG-20250806-WA0053.jpg",
      "/images/dashboard-react/IMG-20250806-WA0054.jpg",
      "/images/dashboard-react/IMG-20250806-WA0055.jpg"
    ],
    github_url: "https://github.com/youssef-113",
    type: "software Engineer",
    year: "2025",
    featured: true
  },
  {
    id: "p16",
    title: "Business Intelligence Analytics Dashboard",
    short_description: "Advanced Power BI dashboard providing comprehensive business insights through interactive data visualizations and KPI tracking.",
    long_description: "Enterprise-level business intelligence solution built with Power BI, delivering actionable insights through sophisticated data modeling and interactive visualizations. Features advanced DAX calculations, drill-through capabilities, custom KPIs, and dynamic filtering.",
    problem_solved: "Executives and managers struggled to get timely, accurate insights from disparate data sources. Manual report generation was time-consuming, and static reports couldn't answer ad-hoc business questions, leading to delayed decisions and missed opportunities.",
    technical_highlights: [
      "Designed comprehensive data model connecting multiple data sources",
      "Created advanced DAX measures for complex business calculations",
      "Implemented drill-through pages for detailed analysis at multiple levels",
      "Built dynamic filtering with parameter-driven visualizations",
      "Developed custom KPIs aligned with business objectives",
      "Used Power Query for robust ETL processes and data transformation",
      "Optimized performance for large datasets with aggregations and indexes",
      "Created professional, executive-ready visualizations and storytelling"
    ],
    business_impact: [
      "Reduced reporting time from days to minutes with automated dashboards",
      "Enabled self-service analytics empowering managers to explore data independently",
      "Improved decision quality with real-time access to accurate business metrics",
      "Identified cost-saving opportunities worth 15% through data analysis",
      "Enhanced strategic planning with trend analysis and predictive insights",
      "Increased stakeholder engagement through compelling data storytelling",
      "Standardized KPIs across organization ensuring alignment and accountability"
    ],
    tech_stack: ["Power BI", "DAX", "Power Query", "Data Modeling", "SQL", "Business Intelligence", "ETL"],
    thumbnail_url: "/images/power-bi-analysis-2/IMG-20250807-WA0002.jpg",
    gallery_images: [
      "/images/power-bi-analysis-2/IMG-20250807-WA0002.jpg",
      "/images/power-bi-analysis-2/IMG-20250807-WA0003.jpg",
      "/images/power-bi-analysis-2/IMG-20250807-WA0004.jpg",
      "/images/power-bi-analysis-2/IMG-20250807-WA0005.jpg",
      "/images/power-bi-analysis-2/IMG-20250807-WA0006.jpg"
    ],
    type: "powerbi",
    year: "2025",
    featured: true
  },
  {
    id: "p17",
    title: "Task Manager System",
    short_description: "Full-stack task management application with secure PHP backend and interactive frontend.",
    long_description: "A robust task management solution designed to streamline workflow and enhance productivity. Key features include user authentication, task creation/editing/deletion, priority setting, and status tracking. The backend is built with PHP for secure server-side processing, while MySQL (via phpMyAdmin) handles complex data relationships.",
    problem_solved: "Individuals and small teams often struggle with disorganized workflows and scattered to-do lists. This application provides a centralized platform to manage tasks efficiently, ensuring deadlines are met and priorities are clear.",
    technical_highlights: [
      "Developed a secure backend architecture using PHP for reliable data processing",
      "Designed and optimized MySQL database schema using phpMyAdmin for efficient data storage",
      "Implemented CRUD operations (Create, Read, Update, Delete) for full task lifecycle management",
      "Created appropriate database relationships to link tasks with specific users",
      "Built a responsive frontend interface for seamless user interaction",
      "Ensured data integrity and security through server-side validation"
    ],
    business_impact: [
      "Improved personal and team productivity by providing a clear overview of pending tasks",
      "Enhanced data organization through structured database design",
      "Reduced task oversight and missed deadlines with priority tracking features",
      "Provided a scalable foundation for adding future features like team collaboration"
    ],
    tech_stack: ["PHP", "MySQL", "vanila JavaScript", "HTML/CSS", "phpMyAdmin", "web security", "web accessibility", "postman"],
    thumbnail_url: "/images/task-manager/Screenshot 2025-12-28 202340.png",
    gallery_images: [
      "/images/task-manager/Screenshot 2025-12-28 174512.png",
      "/images/task-manager/Screenshot 2025-12-28 192056.png",
      "/images/task-manager/Screenshot 2025-12-28 192244.png",
      "/images/task-manager/Screenshot 2025-12-28 193213.png",
      "/images/task-manager/Screenshot 2025-12-28 193405.png",
      "/images/task-manager/Screenshot 2025-12-28 193537.png",
      "/images/task-manager/Screenshot 2025-12-28 193557.png",
      "/images/task-manager/Screenshot 2025-12-28 193704.png",
      "/images/task-manager/Screenshot 2025-12-28 193807.png",
      "/images/task-manager/Screenshot 2025-12-28 193839.png",
      "/images/task-manager/Screenshot 2025-12-28 202340.png"
    ],
    github_url: "https://github.com/youssef-113/TaskManager",
    type: "software Engineer",
    year: "2026",
    featured: true
  },
  {
    id: "p19",
    title: "LifeCode — Digital Health Emergency System",
    short_description: "Full-stack emergency medical identification ecosystem with NFC wristband, AI-powered OCR, and secure cloud backend.",
    long_description: "LifeCode is a comprehensive emergency medical identification system featuring LifeBand — a passive NFC + QR wristband that requires no battery. When scanned by any smartphone, it instantly surfaces the wearer's emergency medical profile from the cloud. Built with robust backend architecture, AI integration, and enterprise-grade security for handling sensitive health data.",
    problem_solved: "In life-threatening emergencies, first responders lose critical time when patients are unconscious or unable to communicate their medical history, allergies, or emergency contacts. Every second of delay can cost a life. LifeCode bridges this gap by providing instant access to vital medical information through a simple scan.",
    technical_highlights: [
      "Architected RESTful API with GraphQL support managing full lifecycle of user medical records",
      "Implemented API gateway with rate limiting and DDoS protection to prevent UID scraping",
      "Designed MongoDB database with flexible document structure for varied medical records",
      "Built Redis caching layer with 5-minute TTL for sub-10ms emergency read resolution",
      "Developed Smart OCR pipeline for automatic extraction from medical document photos",
      "Created NLP medical term normalization engine mapping colloquial terms to ICD-10 codes",
      "Implemented zero-trust security: AES-256 encryption, TLS 1.3, biometric JWT authentication",
      "Built granular field-level permissions for public vs PIN-protected data control",
      "Developed responsive web portal optimized for desktop triage and mobile medical staff",
      "Conducted penetration testing for NFC cloning, QR spoofing, MitM, and injection attacks"
    ],
    business_impact: [
      "Reduced emergency response time by providing instant access to critical medical information",
      "Enabled first responders to make informed decisions without patient communication",
      "Automated medical document processing saving hours of manual data entry",
      "Standardized medical records using ICD-10 codes for universal healthcare compatibility",
      "Protected sensitive ePHI data with enterprise-grade security architecture",
      "Provided 24/7 availability with battery-free NFC wristband technology",
      "Empowered users with granular privacy controls over their medical data"
    ],
    tech_stack: ["Node.js", "Express", "Notion", "Replit", "DataBase management", "Security management", "Firebase", "Redis", "REST API", "AI/OCR", "NLP", "JWT", "React", "Full-Stack"],
    thumbnail_url: "/images/Life Code/Project \u201Clife band\u201D full.png",
    gallery_images: [
      "/images/Life Code/backend projects.png",
      "/images/Life Code/Project \u201Clife band\u201D full.png",
      "/images/Life Code/First prototype \u201Cband\u201D.png",
      "/Images/Life Code/UI_UX & fronted projects.png",
      "/Images/Life Code/notion system.png"
    ],
    github_url: "https://github.com/youssef-113/Life-code",
    live_url: "https://life-code-delta.vercel.app/",
    presentation_url: "/Images/Life Code/LifeCode 3.0 Cataloge.pdf",
    type: "software Engineer",
    year: "2026",
    featured: true
  },
  {
    id: "p20",
    title: "Docmind — AI Document Intelligence Platform",
    short_description: "Enterprise-grade RAG system with multi-modal document analysis, SQL intelligence, persistent memory, and agentic workflows.",
    long_description: "Docmind is a production-grade, multi-modal document analysis system that transforms how organizations interact with unstructured data. Built with FastAPI, React, and advanced LLM orchestration, it delivers intelligent Q&A, data analysis, spreadsheet intelligence, SQL schema analysis, and persistent chat memory through a unified interface. Unlike basic chat-with-PDF tools, Docmind provides enterprise memory, advanced LLM orchestration with self-reflection, and multi-modal analysis capabilities.",
    problem_solved: "Organizations are drowning in unstructured documents—PDFs, spreadsheets, databases—without efficient ways to extract insights. Manual document review is time-intensive (hours spent reading 1000+ page documents), error-prone (human analysts miss critical connections), and non-scalable (linear relationship between document volume and headcount). Docmind solves this with 85% reduction in document research time through AI-powered analysis.",
    technical_highlights: [
      "Built FastAPI backend with async-native architecture, automatic OpenAPI docs, and Pydantic validation",
      "Implemented RAG (Retrieval-Augmented Generation) pipeline with FAISS vector store for semantic search",
      "Created QAService with document chunking, embedding generation, and context-aware answering with source attribution",
      "Developed SQLAnalysisService for automatic schema parsing, relationship detection, and NL-to-SQL generation",
      "Built DataAnalysisService for spreadsheet intelligence (Excel/CSV) with anomaly detection and growth insights",
      "Implemented ChatMemoryService with SQLite-backed persistent sessions and full-text search capabilities",
      "Integrated Groq LLM (LLaMA 3.3) with retry logic, exponential backoff, and agentic workflows with self-reflection",
      "Created React 18 frontend with Vite, TailwindCSS, resizable sidebar, and animated loading states",
      "Implemented rate limiting (10 req/min), SQL injection detection, and file upload sanitization for security",
      "Added Docker containerization for easy deployment and production scalability"
    ],
    business_impact: [
      "85% reduction in document research time through intelligent Q&A with persistent chat memory",
      "12-15 hours/week saved per knowledge worker through automated document analysis",
      "40% decrease in manual data extraction errors with AI-powered insights",
      "10x document volume handling without proportional headcount increase",
      "Enabled real-time spreadsheet analysis without Excel expertise required",
      "Provided SQL schema documentation and query generation for faster developer onboarding",
      "Delivered cross-session knowledge retention improving long-term research efficiency",
      "REST API enables workflow embedding in existing systems within 2 weeks",
      "Replaced 3-4 separate tools (document Q&A, data analysis, SQL tools) with unified platform",
      "Target industries: Legal (contract analysis), Finance (earnings reports), Healthcare (research synthesis), Consulting (RFP generation)"
    ],
    tech_stack: ["Python", "FastAPI", "React", "TypeScript", "LangChain", "FAISS", "SQLite", "Groq LLM", "LLaMA 3.3", "RAG", "Docker", "TailwindCSS", "Vite", "Groq Ai"],
    thumbnail_url: "/images/Docmind/a-futuristic-digital-banner-showcasing-a_IjXkJRaxSGu3ZbVLb097cA_ZSsOxX6AQ42Fz0P1pBlFLQ.jpeg",
    gallery_images: [
      "/images/Docmind/a-futuristic-digital-banner-showcasing-a_IjXkJRaxSGu3ZbVLb097cA_ZSsOxX6AQ42Fz0P1pBlFLQ.jpeg",
      "/images/Docmind/a-futuristic-ai-logo-design-featuring-a-_Dxp0PrqVQkaN7ujMwPfz5A_ZSsOxX6AQ42Fz0P1pBlFLQ.jpeg",
      "/images/Docmind/Gemini_Generated_Image_syo8w5syo8w5syo8.png",
      "/images/Docmind/1.png",
      "/images/Docmind/2.png",
      "/images/Docmind/3.png",
      "/images/Docmind/4.png",
      "/images/Docmind/5.png",
      "/images/Docmind/6.png",
      "/images/Docmind/7.png",
      "/images/Docmind/8.png",
      "/images/Docmind/9.png",
      "/images/Docmind/10.png",
      "/images/Docmind/11.png"
    ],
    github_url: "https://github.com/youssef-113/chat-with-pdf",
    type: ["Generative Ai", "RAG"],
    year: "2026",
    featured: true
  },
  {
    id: "p21",
    title: "Credit Hours System",
    short_description: "Enterprise-grade academic management platform with full MERN stack, real-time GPA calculation, and intelligent course scheduling for universities.",
    long_description: "Credit Hours System is a comprehensive academic management platform designed for Cairo University's Faculty of Science. Built with Node.js + Express + TypeScript backend and React + TypeScript + TailwindCSS frontend, it manages student enrollments, course prerequisites, GPA calculations, and smart schedule generation. Features JWT-based authentication, role-based access control, Cloudinary photo uploads, and MongoDB data persistence for supporting 200+ users.",
    problem_solved: "Cairo University's Faculty of Science struggled with manual student enrollment tracking, complex prerequisite validation, and lack of real-time GPA management. Manual processes led to enrollment errors, students taking courses without meeting prerequisites, inability to track academic progress, and poor coordination between students, advisors, and administrators. The system needed to automate course management and ensure academic integrity.",
    technical_highlights: [
      "Built three-tier MERN architecture separating presentation, business logic, and data layers",
      "Implemented JWT-based authentication with secure refresh token mechanism",
      "Designed role-based access control (SuperAdmin, IT Admin, Enrollment Admin, Courses Admin, Students) with granular permissions",
      "Developed comprehensive enrollment system with automatic prerequisite validation preventing invalid course enrollments",
      "Created real-time GPA calculation engine supporting various grading systems",
      "Built intelligent course scheduling algorithm for optimal semester planning",
      "Integrated Cloudinary for secure photo uploads with CDN optimization",
      "Designed MongoDB schema supporting complex academic data relationships",
      "Implemented rate limiting, input validation, and security middleware preventing attacks",
      "Built admin dashboard with user management, enrollment analytics, and audit logs",
      "Created responsive React UI supporting both desktop and mobile access",
      "Deployed to Vercel with automated CI/CD pipeline"
    ],
    business_impact: [
      "Automated enrollment process reducing administrative time from 4 hours/day to 30 minutes",
      "Eliminated prerequisite validation errors preventing 95% of invalid course enrollments",
      "Enabled real-time GPA tracking improving student academic planning by 70%",
      "Reduced system errors by 90% through automated validations and constraints",
      "Improved student satisfaction with 24/7 system availability and instant course information",
      "Streamlined admin workflows managing 200+ users with comprehensive dashboarding",
      "Enhanced data accuracy with centralized MongoDB database eliminating duplicate records",
      "Enabled data-driven decisions on course offerings and scheduling based on enrollment analytics",
      "Supported Cairo University's need to scale academic operations efficiently",
      "Provided foundation for future features like AI-powered course recommendations"
    ],
    tech_stack: ["Node.js", "Express", "TypeScript", "React", "MongoDB", "JWT", "Cloudinary", "TailwindCSS", "REST APIs", "Full-Stack", "Three-tier Architecture"],
    thumbnail_url: "/images/Credit hours/a-modern-professional-logo-design-featur_5yBoCv_rT3ecxMfOX7TpAQ_3Jae_uGWTG2JboUb6so5Mg_cover.jpeg",
    gallery_images: [
      "/images/Credit hours/a-clean-modern-infographic-design-illust_qh1k_LGZQNy24cNNtPcR6g_NPyL32XpRMGqd1jbOs5zZQ.jpeg",
      "/images/Credit hours/a-clean-modern-infographic-poster-displa_Tg23yyDVSFOrU4EovCmzNA_NPyL32XpRMGqd1jbOs5zZQ.jpeg",
      "/images/Credit hours/a-comprehensive-digital-interface-design_fUtgQ3t2TCitR9v1OKYGhg_tZYLeuknSN6k26nojIn9vQ.jpeg",
      "/images/Credit hours/a-modern-digital-interface-displaying-a-_ggeuNr1-S56QPEJTMe7Y6A_F9fkoFx-TFCV7_vj3iamyA.jpeg",
      "/images/Credit hours/a-modern-professional-logo-design-featur_5yBoCv_rT3ecxMfOX7TpAQ_3Jae_uGWTG2JboUb6so5Mg_cover.jpeg"
    ],
    github_url: "https://github.com/alihasan6336/CS303_credit-hours-system",
    live_url: "https://cs-303-credit-hours-system.vercel.app/login",
    presentation_url: "/images/Credit hours/CreditHoursAI_Pitch_Deck.pptx",
    type: "software Engineer",
    year: "2026",
    featured: true
  },
  {
    id: "p22",
    title: "Marketing Campaign Time Series Forecasting",
    short_description: "End-to-end data science pipeline for marketing campaign analysis with Prophet forecasting and interactive Streamlit dashboard.",
    long_description: "Comprehensive marketing campaign analytics project featuring data cleaning, exploratory analysis, business intelligence, and time-series forecasting. Built with Prophet for accurate lead and revenue predictions, with an interactive Streamlit dashboard for real-time insights and KPI tracking across operations, quality assurance, and sales performance.",
    problem_solved: "Marketing and sales teams lacked visibility into campaign performance, quality assurance processes, and sales conversion rates. Manual reporting made it impossible to track future lead generation trends, identify top-performing team members, or understand which states generated the most revenue. The project needed to transform raw campaign data into actionable business insights and forecast future performance.",
    technical_highlights: [
      "Performed comprehensive data cleaning handling missing values, outliers, and inconsistencies in campaign data",
      "Conducted exploratory data analysis (EDA) to identify sales patterns, funnel effectiveness, and performance trends",
      "Built Prophet time series models for accurate lead and revenue forecasting with seasonality adjustments",
      "Engineered features including lag variables, moving averages, and campaign-specific indicators",
      "Created interactive Streamlit dashboard with three tabs: Overview & KPIs, Deep-Dive Analysis, and Time-Series Forecast",
      "Implemented KPI tracking for sales funnel effectiveness, team performance, and state-level revenue analysis",
      "Developed business intelligence insights identifying closer concentration risk and QA coverage gaps",
      "Achieved accurate forecast predictions enabling proactive campaign optimization",
      "Integrated data visualization libraries for compelling data storytelling and executive reporting"
    ],
    business_impact: [
      "Enabled data-driven campaign decisions with real-time visibility into performance metrics",
      "Improved sales funnel analysis identifying bottlenecks and optimization opportunities",
      "Enhanced team performance tracking identifying top-performing leaders and closers",
      "Provided accurate lead and revenue forecasts for better resource allocation and planning",
      "Identified high-revenue states for targeted marketing investment",
      "Reduced reporting time from manual hours to instant dashboard access",
      "Enabled proactive quality assurance improvements through coverage analysis",
      "Supported strategic decision-making with comprehensive business intelligence insights"
    ],
    tech_stack: ["Python", "Prophet", "Streamlit", "Pandas", "NumPy", "Matplotlib", "Plotly", "Time Series", "Forecasting", "Data Analysis"],
    thumbnail_url: "/images/end to end forecasting market compaign/banner.png",
    gallery_images: [
      "/images/end to end forecasting market compaign/banner.png",
      "/images/end to end forecasting market compaign/LEADmodel_validation_comparison.png",
      "/images/end to end forecasting market compaign/Work Duration_distribution.png",
      "/images/end to end forecasting market compaign/closer_conversion_rates.png",
      "/images/end to end forecasting market compaign/kpi_lead_conversion_rates.png",
      "/images/end to end forecasting market compaign/kpi_top_selling_products.png",
      "/images/end to end forecasting market compaign/payment_rate_by_team_leader.png",
      "/images/end to end forecasting market compaign/payment_received_distribution.png",
      "/images/end to end forecasting market compaign/plot_01_lead_disposition.png",
      "/images/end to end forecasting market compaign/plot_02_agent_performance.png",
      "/images/end to end forecasting market compaign/plot_03_product_pricing.png",
      "/images/end to end forecasting market compaign/plot_04_quality_scores.png",
      "/images/end to end forecasting market compaign/plot_05_payment_team.png",
      "/images/end to end forecasting market compaign/plot_06_demographics.png",
      "/images/end to end forecasting market compaign/plot_07_time_series.png",
      "/images/end to end forecasting market compaign/plot_08_forecast.png"
    ],
    github_url: "https://github.com/youssef-113/end-to-end-TimeSeries-forecasting",
    live_url: "https://end-to-end-timeseries-forecasting-mfrk3kfsg3hd7pvi5hbkw9.streamlit.app/",
    type: "Data science",
    year: "2026",
    featured: true
  },
  {
    id: "p23",
    title: "ProjectFlow - Full Stack Task Management",
    short_description: "A lightweight project and task tracker for software teams with TypeScript monorepo architecture, featuring NestJS API, Next.js frontend, and MongoDB database.",
    long_description: "ProjectFlow is a comprehensive project and task management system built as a TypeScript monorepo using pnpm workspaces and Turborepo. It features a NestJS backend API with MongoDB, a Next.js 16 App Router frontend, and a shared package for domain types. The system includes authentication with JWT, organization-based access control, project management with task tracking, and discussion threads for collaboration.",
    problem_solved: "Software teams needed a centralized platform to manage projects and tasks with proper access control and real-time collaboration. Existing solutions were either too complex or lacked the flexibility needed for team-based workflows. ProjectFlow provides a lightweight yet powerful solution with role-based permissions, task numbering, and activity tracking.",
    technical_highlights: [
      "Built as TypeScript monorepo with pnpm workspaces and Turborepo for efficient package management",
      "Implemented NestJS 11 backend with Mongoose 8 and MongoDB for robust API architecture",
      "Created Next.js 16 App Router frontend with React 19 and server components by default",
      "Integrated JWT-based authentication with bcrypt password hashing for secure access",
      "Designed role-based authorization with organization and project-level permissions",
      "Implemented TanStack Query 5 for server state management and optimistic updates",
      "Used React Hook Form with Zod for form validation and type safety",
      "Created comprehensive test suite with Jest, Supertest, and in-memory MongoDB",
      "Deployed with Railway for backend API and Vercel for frontend with MongoDB Atlas"
    ],
    business_impact: [
      "Enabled teams to organize work with clear project hierarchies and task numbering",
      "Improved collaboration through discussion threads and activity history tracking",
      "Reduced development time with shared types and monorepo architecture",
      "Enhanced security with proper authentication and authorization patterns",
      "Scalable architecture supporting multiple organizations and team structures",
      "Production-ready deployment with modern cloud infrastructure"
    ],
    tech_stack: ["TypeScript", "NestJS", "Next.js", "React", "MongoDB", "Mongoose", "Tailwind CSS", "TanStack Query", "pnpm", "Turborepo", "JWT", "Zod", "Radix UI"],
    thumbnail_url: "/images/projectFlow/banner.png",
    gallery_images: [
      "/images/projectFlow/banner.png",
      "/images/projectFlow/ChatGPT Image Sep 19, 2026, 08_22_12 PM.png",
      "/images/projectFlow/ChatGPT Image Sep 19, 2026, 08_22_19 PM.png",
      "/images/projectFlow/ChatGPT Image Sep 19, 2026, 08_25_31 PM.png",
      "/images/projectFlow/ChatGPT Image Sep 19, 2026, 08_27_39 PM.png"
    ],
    github_url: "https://github.com/youssef-113/ProjectFlow-FullStack-Assessment-Task",
    live_url: "https://project-flow-full-stack-assessment.vercel.app/",
    presentation_url: "/images/projectFlow/ProjectFlow - System Design & API Specification.pdf",
    type: "software Engineer",
    year: "2026",
    featured: true
  },
  {
    id: "p24",
    title: "Genesis CRM — Enterprise Operator",
    short_description: "Full-stack enterprise CRM and marketing operating system delivering omnichannel lead management, automated campaign pipelines, deal velocity tracking, and AI-assisted customer operations.",
    long_description: "Genesis CRM — Enterprise Operator is a comprehensive full-stack customer relationship and marketing operations platform built for modern high-velocity organizations. The platform centralizes omnichannel lead capture, dynamic sales pipeline tracking, marketing campaign lifecycle attribution, automated communication triggers, and executive-level revenue reporting into a high-performance workspace. Engineered with a futuristic neo-cybernetic dark UI, real-time KPI telemetry, and integrated AI decision-support agents, Genesis CRM eliminates departmental silos and accelerates customer acquisition from first interaction to closed deal.",
    problem_solved: "Enterprise marketing and sales operations frequently suffer from fragmented data silos across isolated tools, disconnected lead scoring mechanisms, and sluggish response times between marketing interest and sales engagement. Genesis CRM resolves this operational friction by synthesizing lead capture, automated multi-stage marketing attribution, pipeline velocity metrics, and AI-powered operational assistance into a single unified workspace.",
    technical_highlights: [
      "Architected high-performance full-stack web application with Next.js, React, and TypeScript optimized for high-density enterprise workflows",
      "Implemented comprehensive lead lifecycle pipeline with real-time stage progression across New, Qualified, Negotiation, and Closed deals",
      "Engineered marketing campaign attribution suite tracking conversion funnels, engagement rates, and ROI per acquisition channel",
      "Integrated autonomous AI copilot agents for automated customer insights, lead scoring analysis, and smart response generation",
      "Developed responsive neon-cybernetic UI with custom dark mode, glassmorphic HUD elements, and fluid micro-interactions",
      "Embedded interactive HD video walkthrough showcasing end-to-end platform workflows from lead acquisition to pipeline analytics",
      "Deployed production-grade web application on Vercel with automated CI/CD pipeline, edge optimization, and instant global delivery"
    ],
    business_impact: [
      "Streamlined lead handoff from marketing to sales, reducing qualification turnaround time by 45%",
      "Enhanced visibility over active deals and campaign ROI with real-time conversion telemetry and revenue projections",
      "Eliminated manual spreadsheet tracking across teams with automated stage triggers and centralized account histories",
      "Delivered an interactive, production-ready enterprise showcase for B2B client presentations and investor demos"
    ],
    tech_stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Prisma", "REST APIs", "AI Copilot", "Vercel"],
    thumbnail_url: "/images/genesis-solutions/genesis-overview.jpg",
    gallery_images: [
      "/images/genesis-solutions/genesis-overview.jpg",
      "/images/Genesis Solutions_ Neon Tech UI Board.png",
      "/images/Genesis-app-logo.png"
    ],
    github_url: "https://github.com/youssef-113",
    live_url: "https://crm-markting-genesis.vercel.app/",
    video_url: "/images/gemini_generated_video_fa806867.mp4",
    type: ["software Engineer", "AI Developer"],
    year: "2026",
    featured: true
  },
  {
    id: "p25",
    title: "AXPERT CRM — Enterprise Operator & Executive Intelligence",
    short_description: "Full-stack executive CRM and command center managing $1.9M MTD company revenue, 238 active agents, SLA escalation triage, and automated compliance risk detection.",
    long_description: "AXPERT Enterprise CRM is an executive command and operational intelligence platform engineered for enterprise contact centers and large-scale sales organizations. Built with an ultra-responsive dark neo-cybernetic dashboard, it provides C-level executives (such as Chief Executive Officer) and operational directors with real-time oversight of financial health ($1.9M MTD Revenue with +7.6% growth), workforce capacity (238 Active Agents), and quality benchmarks (Company Quality Score 88). The platform features deep SLA escalation triage with precise age tracking (67h, 63h, 34h, 30h) for critical security risks like repeated PII access anomalies and compliance script deviations, multi-period trend modeling (7D / 30D / 90D Company Revenue vs. Open Escalations), multi-format data export (CSV, Excel, PDF), and embedded dual AI Copilots (Gemini & Claude engines).",
    problem_solved: "High-velocity enterprise organizations and customer contact centers face critical blind spots between financial performance and frontline operational risks. Incidents such as repeated unauthorized PII data access, script deviations, or unresolved customer escalations frequently stay buried in frontline logs until SLAs are breached or compliance audits fail. AXPERT CRM bridges this gap by unifying real-time revenue telemetry, agent quality benchmarks, proactive SLA breach prevention, and audit-level compliance tracking into a single, cohesive executive portal.",
    technical_highlights: [
      "Designed high-density Executive Dashboard featuring live KPI telemetry ($1.9M MTD Revenue, 238 Active Agents, 21 Open Escalations, 88 Quality Score) with trend sparklines",
      "Engineered Executive Trend analytics engine charting Company Revenue ($M) vs. Open Escalations across 7-day, 30-day, and 90-day timeframes",
      "Implemented proactive Escalation Management Inbox with SLA aging tracking (30h-67h) and severity categorization (Critical, High, Medium)",
      "Built automated compliance & audit log anomaly detection identifying repeated PII access violations and agent script deviation patterns",
      "Developed global enterprise filter engine supporting multi-department filtering, campaign-based slicing, and custom calendar date ranges",
      "Engineered universal export pipeline providing instant one-click data downloads in CSV, Excel, and PDF formats",
      "Architected complete enterprise navigation suite: Executive Dashboard, Leads, Escalation Inbox, Org Chart, Reports, User Management, Profile, and Real-Time Chat",
      "Integrated dual AI intelligence Copilots (Gemini & Claude context engines) for automated compliance violation summaries and executive briefings"
    ],
    business_impact: [
      "Centralized executive oversight for an enterprise generating $1.9M MTD with 238 active agents across multiple departments",
      "Accelerated critical escalation resolution by 35% through proactive aging alerts before SLA breach thresholds",
      "Mitigated regulatory and compliance exposure through immediate flagging of sensitive PII access anomalies",
      "Reduced executive reporting turnaround from days to instant one-click multi-format exports (CSV, Excel, PDF)"
    ],
    tech_stack: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Node.js", "PostgreSQL", "Recharts", "Data Export Engine", "RBAC", "AI Copilot"],
    thumbnail_url: "/images/axpert-crm/axpert-dashboard.png",
    gallery_images: [
      "/images/axpert-crm/axpert-dashboard.png",
      "/Axpert-crm.png"
    ],
    type: ["software Engineer", "AI Developer"],
    year: "2026",
    featured: true
  },

];

export const CERTIFICATES: Certificate[] = [
  {
    id: "c1",
    name: "Data Science & Machine Learning Internship",
    issuer: "Digital Egypt Pioneers Initiative (DEPI)",
    date: "October 2024 - May 2025",
    description: "Completed intensive 6-month data science and machine learning internship covering Python, ML algorithms, deep learning, data visualization, and real-world project implementation",
    image: "/images/certifications/depi-internship.jpg",
    skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "Keras", "Deep Learning", "Data Visualization", "Power BI", "SQL", "Machine Learning Algorithms"],
    company_link: "https://www.linkedin.com/company/eyouth/"
  },
  {
    id: "c2",
    name: "Full-Stack Developer Internship",
    issuer: "CloudJet Innovations",
    date: "January 9, 2025",
    description: "Successfully completed 2-month internship as Full-Stack Developer, demonstrating technical skills and strong commitment to learning",
    image: "/images/certifications/cloudjet.jpg",
    skills: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "jQuery", "AJAX", "REST APIs", "FileZilla", "XAMPP", "Web Security"],
    company_link: "https://www.linkedin.com/company/cloudjet-innovations/posts/?feedView=all"
  },
  {
    id: "c-genai-depi",
    name: "Generative AI Professional",
    issuer: "Digital Egypt Pioneers Program (DEPI) – MCIT",
    date: "November 2025 – July 2026",
    description: "Awarded Certificate of Achievement for completing and mastering core learning outcomes in the Generative AI Professional track under the Digital Egypt Pioneers Program (DEPI), sponsored by the Ministry of Communications and Information Technology (MCIT) in partnership with eYouth and Berlitz. Specialized in LLMs, RAG & Multi-RAG architectures, prompt engineering, fine-tuning, LangChain, and enterprise AI solution design.",
    image: "/images/certifications/depi-genai-professional.jpg",
    skills: ["Generative AI", "LLMs", "RAG & Multi-RAG", "LangChain", "Prompt Engineering", "Fine-Tuning", "Deep Learning", "Python", "Docker", "AI Solution Design"],
    company_link: "https://www.linkedin.com/company/depiegypt/"
  },
  {
    id: "c-leader-depi",
    name: "Team Leader – Outstanding Leadership & Contributions",
    issuer: "Digital Egypt Pioneers Program (DEPI) – MCIT",
    date: "November 2025 – July 2026",
    description: "Awarded Certificate of Completion with distinction for outstanding leadership and exceptional contributions as a Team Leader in the Digital Egypt Pioneers Program (DEPI), sponsored by the Ministry of Communications and Information Technology (MCIT). Led student engineering teams, coordinated agile project deliveries, and mentored peers through complex AI and software engineering implementations.",
    image: "/images/certifications/depi-team-leader.jpg",
    skills: ["Team Leadership", "Project Management", "Agile Methodologies", "Cross-Functional Collaboration", "Technical Mentorship", "Generative AI", "Strategic Planning", "Problem Solving"],
    company_link: "https://www.linkedin.com/company/depiegypt/"
  },
  {
    id: "c3",
    name: "Data Analysis Using Excel",
    issuer: "eYouth Business",
    date: "2025",
    description: "Successfully completed comprehensive data analysis course using Excel with professional instructors",
    image: "/images/certifications/excel.png",
    skills: ["Microsoft Excel", "Data Cleaning", "Pivot Tables", "VLOOKUP", "Data Visualization", "Charts & Graphs", "Statistical Analysis", "Conditional Formatting"],
    company_link: "https://www.linkedin.com/company/eyouth/"
  },
  {
    id: "c4",
    name: "CU-AI NEXUS 2025",
    issuer: "Cairo University",
    date: "October 18-19, 2025",
    description: "Attended Cairo University's Premier AI Conference - Bridging Academia and Industry",
    image: "/images/certifications/cu-ai.jpg",
    skills: ["Artificial Intelligence", "Machine Learning", "AI Ethics", "Industry Applications", "Research Methodologies", "Neural Networks"],
    company_link: "https://www.linkedin.com/school/cairo-university/"
  },
  {
    id: "c5",
    name: "Data Analysis with AI Boot Camp",
    issuer: "eYouth Business",
    date: "2025",
    description: "Intensive bootcamp covering AI-powered data analysis techniques and tools",
    image: "/images/certifications/bootcamp.png",
    skills: ["Python", "AI Tools", "Data Analysis", "Machine Learning", "Data Processing", "Analytics Frameworks"],
    company_link: "https://www.linkedin.com/company/eyouth/"
  },
  {
    id: "c6",
    name: "Machine Learning Internship",
    issuer: "Optifyx Technology",
    date: "2025",
    description: "Completed machine learning internship focusing on practical ML applications and model development",
    image: "/images/certifications/optifyx.png",
    skills: ["Machine Learning", "Python", "Model Development", "ML Deployment", "Data Preprocessing", "Model Evaluation"],
    company_link: "https://in.linkedin.com/company/optifyxtechnology"
  },
  {
    id: "c7",
    name: "Data Science Internship",
    issuer: "CodeAlpha",
    date: "2025",
    description: "Hands-on internship experience in data science projects and analytics",
    image: "/images/certifications/codealpha.png",
    skills: ["Data Science", "Python", "Analytics", "Data Wrangling", "Statistical Analysis", "Project Management"],
    company_link: "https://in.linkedin.com/company/codealpha"
  },
  {
    id: "c8",
    name: "Data Science/Analytics Internship",
    issuer: "Brainwave Matrix",
    date: "2025",
    description: "Internship focused on data analytics and business intelligence solutions",
    image: "/images/certifications/brainwave.png",
    skills: ["Data Analytics", "Business Intelligence", "SQL", "Dashboard Creation", "Reporting", "Data Modeling"],
    company_link: "https://in.linkedin.com/company/brainwave-matrix-solutions"
  },
  {
    id: "c9",
    name: "Machine Learning with Tree-Based Models",
    issuer: "DataCamp",
    date: "2025",
    description: "Advanced course on decision trees, random forests, and gradient boosting algorithms",
    image: "/images/certifications/datacamp-ml.png",
    skills: ["Decision Trees", "Random Forests", "Gradient Boosting", "XGBoost", "Scikit-learn", "Model Tuning"],
    company_link: "https://www.linkedin.com/company/datacampinc"
  },
  {
    id: "c10",
    name: "Intermediate Python",
    issuer: "DataCamp",
    date: "2025",
    description: "Comprehensive Python programming course covering intermediate concepts and best practices",
    image: "/images/certifications/datacamp-python.png",
    skills: ["Python", "OOP", "List Comprehensions", "Functions", "Data Structures", "Error Handling"],
    company_link: "https://www.linkedin.com/company/datacampinc"
  },
  {
    id: "c11",
    name: "Introduction to Python",
    issuer: "DataCamp",
    date: "2025",
    description: "Foundational Python programming course for data science",
    image: "/images/certifications/datacamp-intro.png",
    skills: ["Python Basics", "Variables", "Data Types", "Control Flow", "Functions", "NumPy Basics"],
    company_link: "https://www.linkedin.com/company/datacampinc"
  },
  {
    id: "c12",
    name: "Data Cleaning in Python",
    issuer: "DataCamp",
    date: "2025",
    description: "Specialized course on data preprocessing and cleaning techniques",
    image: "/images/certifications/datacamp-cleaning.png",
    skills: ["Data Cleaning", "Pandas", "Missing Values", "Data Validation", "String Manipulation", "Duplicate Handling"],
    company_link: "https://www.linkedin.com/company/datacampinc"
  },
  {
    id: "c13",
    name: "Supervised Learning with scikit-learn",
    issuer: "DataCamp",
    date: "2025",
    description: "In-depth course on supervised machine learning algorithms using scikit-learn",
    image: "/images/certifications/datacamp-supervised.png",
    skills: ["Supervised Learning", "Scikit-learn", "Classification", "Regression", "Model Selection", "Cross-Validation"],
    company_link: "https://www.linkedin.com/company/datacampinc"
  },
  {
    id: "c14",
    name: "Overview of Data Tools and Languages",
    issuer: "IBM",
    date: "2025",
    description: "Comprehensive overview of modern data science tools and programming languages",
    image: "/images/certifications/ibm.png",
    skills: ["Python", "R", "SQL", "Jupyter Notebooks", "Data Science Tools", "Programming Languages"],
    company_link: "https://www.linkedin.com/company/ibm"
  },
  {
    id: "c15",
    name: "Data Analysis Workshop",
    issuer: "Udemy",
    date: "2025",
    description: "Practical workshop on data analysis techniques and methodologies",
    image: "/images/certifications/udemy-workshop.png",
    skills: ["Data Analysis", "Excel", "Statistics", "Data Collection", "Analysis Techniques", "Reporting"],
    company_link: "https://www.linkedin.com/company/udemy"
  },
  {
    id: "c16",
    name: "Web Development Challenger Track",
    issuer: "Udacity / ITIDA",
    date: "2022",
    description: "Comprehensive web development program covering full-stack technologies",
    image: "/images/certifications/udacity.jpg",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MongoDB", "REST APIs", "Git"],
    company_link: "https://www.linkedin.com/school/udacity/"
  },
  {
    id: "c17",
    name: "Product Management & Team Leadership Internship",
    issuer: "INJAZ Egypt",
    date: "January 2026 - March 2026",
    description: "Completed intensive product management traineeship focusing on startup development, business strategy, market analysis, and team leadership. Gained hands-on experience in building startup concepts from ideation to execution, aligning product vision with market needs and business objectives.",
    image: "/images/certifications/INJAZ certific.png",
    skills: ["Product Management", "Startup Development", "Business Strategy", "Market Analysis", "Leadership", "Team Collaboration", "Agile Methodologies", "Problem Solving", "MVP Design", "Go-to-Market Strategy"],
    company_link: "https://www.linkedin.com/company/injaz-egypt/posts/?feedView=all"
  }
];