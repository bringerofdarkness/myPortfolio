export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  tech: string[];
  githubUrl?: string;
  category: 'rag' | 'backend' | 'data' | 'ongoing';
  caseStudy: {
    problem: string;
    approach: string;
    engineering: string;
    outcome: string;
  };
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface JourneyItem {
  period: string;
  title: string;
  organization: string;
  description: string;
  bullets: string[];
}

export interface ResearchShowcase {
  title: string;
  status: string;
  problem: string;
  details: string[];
  pipeline: string[];
}

export const profileData = {
  name: "Md. Shahrul Zakaria",
  title: "AI Engineer / Software Engineer",
  tagline: "I build practical AI applications, intelligent backend systems, and data-driven pipelines.",
  location: "Dhaka, Bangladesh",
  email: "md.shahrul.zakaria@gmail.com",
  phone: "01791347484",
  github: "https://github.com/bringerofdarkness/",
  linkedin: "https://www.linkedin.com/in/shahrul-zakaria-24a805230/",
  about: "I am a Software Engineering graduate specializing in the intersection of Artificial Intelligence, backend development, and data engineering. I enjoy building usable products that solve real-world problems—from legal document retrieval-augmented generation (RAG) systems with validation logic to automated ETL pipelines using the Medallion Architecture. My strength lies in connecting machine learning, NLP, databases, and async processing pipelines into robust, scalable software.",
  currentlyLearning: [
    "Production RAG Evaluation & Validation",
    "Multi-Agent Orchestration (LangGraph)",
    "Distributed Tasks (Celery & Redis)",
    "Data Warehousing & Star Schema Optimizations",
    "CNN-Based Transfer Learning for Diagnostics"
  ]
};

export const projectsData: Project[] = [
  {
    id: "document-rag",
    title: "Adaptive Document Preparation System",
    subtitle: "Production-Oriented RAG System",
    description: "An async, containerized PDF ingestion and RAG pipeline featuring layout-aware table extraction and user history context adaptation.",
    bullets: [
      "Built an async PDF ingestion pipeline using PyMuPDF to extract text and dense tables from varied layouts.",
      "Architected a dynamic prompt-adaptation layer with PostgreSQL and LangGraph to auto-adjust LLM context based on user history.",
      "Containerized the multi-service stack (FastAPI, Celery, Redis, Qdrant, Postgres) using Docker for horizontal scaling."
    ],
    tech: ["FastAPI", "LangGraph", "Celery", "Redis", "PostgreSQL", "Qdrant", "Docker", "Pytest", "PyMuPDF"],
    githubUrl: "https://github.com/bringerofdarkness/adaptive-document-prep-Cloudly",
    category: "rag",
    caseStudy: {
      problem: "Standard RAG systems struggle with dense document tables and fail to adapt search queries and prompts based on user interaction history, leading to generic or inaccurate LLM responses.",
      approach: "Built a double-tracked pipeline: (1) A PyMuPDF text/table layout-aware extraction engine that isolates tabular structures, and (2) a state-machine agent workflow using LangGraph that tracks session histories and automatically alters retrieval prompts.",
      engineering: "Implemented an asynchronous system where PDF parsing runs as background Celery tasks, storing text embeddings in Qdrant and metadata/session history in PostgreSQL. Used Docker Compose to bundle the services and Pytest for integration tests.",
      outcome: "Successfully containerized and scaled the multi-service stack, ensuring that complex table data is preserved in chunking and user-context history is dynamically injected, maximizing retrieval accuracy."
    }
  },
  {
    id: "legal-ai",
    title: "Bangladesh Legal AI Assistant",
    subtitle: "RAG System for Legal Documents",
    description: "An end-to-end RAG system optimized for legal research, combining hybrid keyword-semantic search and validation logic.",
    bullets: [
      "Built an end-to-end legal RAG system combining layout-aware PDF parsing and Chroma vector database.",
      "Implemented hybrid retrieval (BM25 + embeddings) with validation logic to maximize relevance and eliminate hallucinations.",
      "Implemented evaluation and validation logic to ensure response quality and reliability."
    ],
    tech: ["Python", "LangChain", "Chroma DB", "BM25", "Sentence Transformers", "Docker"],
    githubUrl: "https://github.com/bringerofdarkness/bd-legal-ai",
    category: "rag",
    caseStudy: {
      problem: "Legal document queries require high precision and zero tolerance for hallucinations. Standard vector search often misses exact legal act names or clauses.",
      approach: "Used hybrid retrieval by combining dense embeddings (via Sentence Transformers for conceptual meaning) and sparse retrieval (BM25 for exact phrasing). Integrated a post-retrieval validation step.",
      engineering: "Wrote custom validators that cross-check the retrieved legal document sections against the final answer before presenting it. The stack was containerized using Docker to ensure reproducible environments.",
      outcome: "Achieved robust response quality and eliminated hallucinations by strictly bounding the model answers to evaluated context fragments."
    }
  },
  {
    id: "data-governance",
    title: "Autonomous Data Governance System",
    subtitle: "Ongoing Security & Document Pipeline",
    description: "A secure Document Review Backend featuring automated PII redaction and async review workflows via LangGraph.",
    bullets: [
      "Developing a LangGraph-driven document review backend featuring automated PII redaction and safe Qdrant indexing.",
      "Implementing async workflows via Celery and Redis to enable pause/resume processing for admin reviews.",
      "Engineered 15+ secured FastAPI endpoints with JWT authentication for dynamic document status tracking."
    ],
    tech: ["FastAPI", "LangGraph", "LangChain", "PostgreSQL", "Celery", "Redis", "Qdrant", "JWT", "Docker"],
    githubUrl: "https://github.com/bringerofdarkness/Autonomous-Data-Governance-System",
    category: "ongoing",
    caseStudy: {
      problem: "Organizations need to review sensitive documents for PII (Personally Identifiable Information) and security flags before indexing them into public vector databases.",
      approach: "Orchestrated a workflow using LangGraph where documents are parsed, processed through PII detection agents, and flagged for manual admin review if high-risk PII is found, pausing execution state.",
      engineering: "Leveraged Celery and Redis to handle the pause-and-resume pipeline states, saving progress to PostgreSQL. Exposed endpoints with role-based JWT validation for administrators to review and approve files.",
      outcome: "Provides a secure gateway that prevents leakage of sensitive data into production vector indices while maintaining full audit logs of compliance reviews."
    }
  },
  {
    id: "olist-pipeline",
    title: "Olist Data Warehouse Pipeline",
    subtitle: "End-to-End Data Engineering System",
    description: "An ETL pipeline transforming raw e-commerce transaction datasets into a clean PostgreSQL star schema warehouse.",
    bullets: [
      "Built an end-to-end ETL pipeline transforming raw e-commerce CSVs using a 3-layer Medallion Architecture.",
      "Designed a relational star schema in PostgreSQL with automated Python failure-retry mechanisms.",
      "Integrated data quality checks (nulls, duplicates) and automated execution using Windows Task Scheduler."
    ],
    tech: ["PostgreSQL", "ETL", "Data Warehousing", "psycopg2", "Python", "Data Modeling"],
    githubUrl: "https://github.com/bringerofdarkness/",
    category: "data",
    caseStudy: {
      problem: "E-commerce transactional records are scattered across multiple messy CSV files, requiring robust cleansing, formatting, and relational schema modeling for analytics.",
      approach: "Organized the ETL using the Medallion Architecture: Bronze (landing raw CSV files), Silver (cleaning datatypes, removing duplicates, and managing null values), and Gold (modeling fact and dimension tables).",
      engineering: "Developed Python scripts using psycopg2 to execute SQL DDL/DML. Built failure-handling retries and integrated automated assertions for schema constraints. Set up Windows Task Scheduler to automate daily pipeline updates.",
      outcome: "Transformed unstructured logs into a query-optimized star schema in PostgreSQL, simplifying reporting query complexity and securing high data quality."
    }
  },
  {
    id: "klyo-backend",
    title: "Klyo Backend",
    subtitle: "E-commerce Backend System",
    description: "A production-grade, modular e-commerce RESTful API supporting JWT authorization, RBAC, and product filtering.",
    bullets: [
      "Developed a production-style, modular e-commerce backend utilizing FastAPI, PostgreSQL and SQLAlchemy ORM.",
      "Implemented strict JWT authentication, Role-Based Access Control (RBAC), and versioned RESTful API endpoints.",
      "Built core transactional business logic including order management, stock validation, and advanced product filtering."
    ],
    tech: ["FastAPI", "PostgreSQL", "SQLAlchemy", "JWT", "OAuth2", "Alembic", "Python"],
    githubUrl: "https://github.com/bringerofdarkness/klyo-backend",
    category: "backend",
    caseStudy: {
      problem: "A scalable online store requires a high-performance backend that handles database transactions (like stock adjustments) concurrently without data inconsistency.",
      approach: "Designed a clean architecture structure dividing logic into router handlers, business service layers, and database models. Utilized SQLAlchemy's ACID transactions to manage inventory.",
      engineering: "Implemented secure RBAC (Admin, Seller, Buyer roles) verified on every API request via JWT dependency injection. Built database migration tracks using Alembic for seamless Schema upgrades.",
      outcome: "Delivered a fully-typed modular API with structured versioning (`/api/v1`), filtering parameters, and database schemas ready for production deployment."
    }
  }
];

export const skillsData: SkillGroup[] = [
  {
    category: "AI & Machine Learning",
    skills: ["Generative AI", "Retrieval-Augmented Generation (RAG)", "LLM Applications", "LangGraph", "LangChain", "NLP", "Embeddings", "Model Evaluation"]
  },
  {
    category: "Backend Development",
    skills: ["Python", "FastAPI", "Flask", "Django", "RESTful APIs", "Celery", "Redis", "SQLAlchemy", "JWT Auth"]
  },
  {
    category: "Data & Databases",
    skills: ["PostgreSQL", "SQL", "Qdrant", "Chroma DB", "ETL Pipelines", "Medallion Architecture", "Data Modeling (Star Schema)", "Data Warehousing"]
  },
  {
    category: "Engineering & Tools",
    skills: ["Docker", "Git", "GitHub", "Pytest", "Hugging Face (Spaces/Datasets)", "Windows Task Scheduler", "CI/CD Basics"]
  }
];

export const journeyData: JourneyItem[] = [
  {
    period: "Jan 2022 – Dec 2025",
    title: "B.Sc. in Software Engineering",
    organization: "Daffodil International University",
    description: "Graduated with a focus on core software engineering practices, database design, computer networks, and algorithms. Built a foundation in software architecture and completed hands-on coursework in web technologies.",
    bullets: [
      "Focused academic work on software development lifecycles, database structures, and system design.",
      "Began exploring AI/ML and deep learning toward the end of my degree, leading to my research thesis."
    ]
  },
  {
    period: "2017 – 2018",
    title: "Sub Editor & Content Writer",
    organization: "Channel Agami (Media)",
    description: "Refined digital content and news reporting. Managed structural flow, language clarity, and coordination within content teams.",
    bullets: [
      "Wrote and edited digital articles with an emphasis on clarity and precision.",
      "Coordinated with editor boards and reporters to ensure publishing accuracy and compliance with deadlines."
    ]
  }
];

export const researchData: ResearchShowcase = {
  title: "Multi-Cancer Visual Diagnosis Using CNN-Based Transfer Learning",
  status: "Ongoing B.Sc. Thesis",
  problem: "Early detection of cancer cells plays a critical role in patient survival. Manual examination of blood smears and skin lesions is time-consuming and error-prone.",
  details: [
    "Conducting research on deep learning-based binary classification for multi-cancer detection using medical image datasets.",
    "Working with blood cell microscopic images (leukemia detection) and skin lesion image datasets (melanoma detection) for analysis.",
    "Applying ensemble learning techniques to combine predictions from multiple pre-trained CNN models (such as ResNet, VGG, or EfficientNet) to improve classification accuracy and robustness."
  ],
  pipeline: [
    "Raw Microscopic / Skin Lesion Images",
    "Preprocessing & Augmentation (Resizing, Normalization, Rotation)",
    "Feature Extraction (CNN Transfer Learning Models)",
    "Ensemble Aggregation Layer",
    "Binary Classification (Normal vs. Malignant)",
    "Grad-CAM Model Explainability"
  ]
};
