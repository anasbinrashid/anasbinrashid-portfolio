/**
 * Single source of truth for all portfolio content.
 * Sources: resume (2026), GitHub profile + repository READMEs.
 * Edit this file to update the site — components only render what is here.
 */
import type { LucideIcon } from "lucide-react";
import {
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  FlaskConical,
  Layout,
  Shield,
  Wrench,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Site / profile                                                      */
/* ------------------------------------------------------------------ */

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a path inside /public with the GitHub Pages base path. */
export const asset = (path: string) => `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;

export const profile = {
  name: "Anas Bin Rashid",
  shortName: "ABR",
  role: "Software Engineer",
  company: "Quest",
  headline: "Software Engineer · AI/ML · Cloud & DevOps",
  location: "Rawalpindi, Pakistan",
  email: "anasbinrashid5@gmail.com",
  phone: "+92 335 5555195",
  github: "https://github.com/anasbinrashid",
  githubUser: "anasbinrashid",
  linkedin: "https://linkedin.com/in/anasbinrashid",
  siteUrl: "https://anasbinrashid.github.io/anasbinrashid-portfolio",
  resume: "/Anas-Bin-Rashid-Resume.pdf",
  description:
    "Software Engineer at Quest and Gold Medalist Computer Science graduate from FAST NUCES. I build production-grade AI systems, cloud-native infrastructure and full-stack software — from RAG pipelines and deep learning models to Kubernetes, CI/CD and GitOps on AWS.",
};

/** Rotating phrases in the hero typing effect. Must stay a module constant. */
export const heroPhrases = [
  "RAG & Generative AI",
  "Cloud & DevOps",
  "Machine Learning",
  "Full-Stack Development",
  "NLP & Transformers",
  "Parallel Computing",
];

export const specializations = [
  "Generative AI & RAG",
  "NLP & Transformers",
  "Cloud & DevOps",
  "Machine Learning",
  "Full-Stack Development",
  "Parallel Computing",
];

export const navItems = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export interface Role {
  /** Sub-role title, only for umbrella positions with several roles. */
  title?: string;
  duration?: string;
  points: string[];
}

export interface Job {
  company: string;
  tab: string;
  title: string;
  duration: string;
  location: string;
  branch: string;
  current?: boolean;
  roles: Role[];
  tech?: string[];
}

export const experiences: Job[] = [
  {
    company: "Quest",
    tab: "Quest",
    title: "Software Engineer",
    duration: "Jun 2026 – Present",
    location: "Islamabad (Onsite)",
    branch: "main",
    current: true,
    roles: [
      {
        points: [
          "Contribute to client projects across multiple domains, supporting the full SDLC — from requirements and development to deployment and production support",
          "Work across backend, cloud and DevOps, as well as AI/ML initiatives",
        ],
      },
    ],
  },
  {
    company: "PTCL Group",
    tab: "PTCL Group",
    title: "AI Engineering Intern",
    duration: "Jul 2025 – Aug 2025",
    location: "Islamabad (Onsite)",
    branch: "feat/rag-pipeline",
    roles: [
      {
        points: [
          "Built a production RAG pipeline for codebase analysis with multi-language support, semantic search and confidence scoring, reducing manual code review time",
          "Implemented intent analysis, query expansion and context-aware response generation over indexed repositories",
          "Deployed via Streamlit with session management and conversation history",
        ],
      },
    ],
    tech: ["Python", "ChromaDB", "GitPython", "Groq API", "Llama 3", "Streamlit"],
  },
  {
    company: "FAST NUCES",
    tab: "FAST NUCES",
    title: "Teaching & Lab Assistant",
    duration: "Jan 2025 – Jun 2026",
    location: "Islamabad (Onsite)",
    branch: "feat/teaching",
    roles: [
      {
        title: "Artificial Intelligence — Teaching Assistant",
        duration: "Jan 2026 – Jun 2026",
        points: [
          "Managed course logistics for 400+ students through assignment design, demos, grading and student support",
          "Guided students through AI/ML concepts and algorithms",
        ],
      },
      {
        title: "Database Systems — Lab Assistant",
        duration: "Jan 2026 – Jun 2026",
        points: [
          "Guided 60+ students, resolved queries and evaluated lab assignments",
          "Covered SQL, MongoDB, ERDs, MS Access and core database concepts",
        ],
      },
      {
        title: "Software for Mobile Devices — Teaching Assistant",
        duration: "Aug 2025 – Jan 2026",
        points: [
          "Assisted in running the course for 400+ students through assignment design, demos, grading and student support",
          "Guided students in Android app development",
        ],
      },
      {
        title: "Computer Networks — Lab Assistant",
        duration: "Jan 2025 – Jun 2025",
        points: [
          "Provided technical support and guidance to 60+ students and evaluated lab assignments",
          "Focused on Cisco Packet Tracer and socket programming",
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

const gh = (repo: string) => `https://github.com/anasbinrashid/${repo}`;

export interface FeaturedProject {
  title: string;
  label: string;
  description: string;
  highlights: string[];
  tech: string[];
  github?: string;
  live?: string;
  file: string;
  code: string[];
}

export const featuredProjects: FeaturedProject[] = [
  {
    title: "FinAI — AI-Powered Financial Platform",
    label: "Final Year Project",
    description:
      "End-to-end financial intelligence platform for Pakistani banking products, featuring a multimodal AI chatbot, loan-eligibility scoring and document simplification. React + TypeScript frontend, Node.js + Express API and MongoDB, with Python FastAPI microservices for RAG, document simplification and ML-based eligibility.",
    highlights: [
      "Hybrid retrieval with FAISS + CLIP; Groq LLaMA 3.3 for advisory",
      "JWT with rotating refresh tokens, rate limiting, field-level encryption and audit logs",
      "Docker Compose deployment with auto-spawned ML services and CI/CD via GitHub Actions",
    ],
    tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "FastAPI", "FAISS", "CLIP", "Docker", "GitHub Actions"],
    file: "finai/advisor.py",
    code: [
      "# hybrid multimodal retrieval → LLM advisory",
      "retriever = HybridRetriever(text=FAISS, image=CLIP)",
      "context = retriever.search(query, bank_docs, top_k=5)",
      "advice = groq.chat(\"llama-3.3-70b\", context, query)",
    ],
  },
  {
    title: "DevSecOps Netflix Deployment on AWS",
    label: "Cloud & DevOps",
    description:
      "A secure CI/CD pipeline that takes a containerised Netflix-style app (TMDB API) from commit to Kubernetes. Jenkins runs SonarQube analysis, OWASP Dependency-Check and Trivy image scanning before images are deployed GitOps-style to AWS EKS.",
    highlights: [
      "Jenkins CI/CD on EC2 with SonarQube, OWASP Dependency-Check and Trivy gates",
      "ArgoCD GitOps deployment to AWS EKS",
      "Prometheus + Grafana + Node Exporter for metrics and monitoring",
    ],
    tech: ["AWS EKS", "EC2", "Jenkins", "Docker", "SonarQube", "Trivy", "OWASP", "ArgoCD", "Prometheus", "Grafana"],
    file: "Jenkinsfile",
    code: [
      "# commit → scan → ship → observe",
      "quality: sonarqube + owasp-dependency-check",
      "image: docker build && trivy image netflix:latest",
      "deploy: argocd app sync netflix --dest eks",
      "observe: prometheus + grafana + node-exporter",
    ],
  },
  {
    title: "Automated GitOps — Market Community Place",
    label: "Cloud & DevOps",
    description:
      "A multi-tier marketplace (Nginx frontend, Node.js/Express API) shipped through a fully automated GitOps pipeline. Terraform provisions the AWS VPC and EC2 host, Ansible configures microk8s and ArgoCD, and GitHub Actions builds SHA-tagged images and updates the Kubernetes manifests that ArgoCD auto-syncs.",
    highlights: [
      "Terraform-provisioned AWS VPC, subnet, security groups and EC2",
      "GitHub Actions → Docker Hub (SHA tags) → manifest bump → ArgoCD auto-sync",
      "Nginx proxies /api to the backend in-cluster; zero-downtime rolling updates",
    ],
    tech: ["Terraform", "Ansible", "AWS", "Kubernetes", "microk8s", "ArgoCD", "GitHub Actions", "Docker", "Nginx", "Node.js"],
    github: gh("Automated-GitOps-Marketplace-Deployment"),
    file: ".github/workflows/ci.yml",
    code: [
      "on: push → main",
      "build: docker build ./backend ./frontend",
      "push: dockerhub/market-app:${{ github.sha }}",
      "gitops: sed -i image-tag k8s/*.yml && git push",
      "cd: argocd auto-sync → rolling update",
    ],
  },
  {
    title: "Multi-Document Multimodal Financial RAG",
    label: "Generative AI",
    description:
      "Production-ready RAG system for financial documents (PDF, Excel, CSV) with OCR fallback for scanned files, four embedding models, FAISS or ChromaDB, and six LLM providers. Answers stream token-by-token with validated [Source, Page] citations, confidence scores and follow-up questions.",
    highlights: [
      "Multimodal search with CLIP and Groq vision models (text→image, image→image)",
      "Evaluation suite: Recall@K, MRR, ROUGE, BLEU, BERTScore, citation precision/recall",
      "Streamlit analytics dashboard, PDF export of sessions, Dockerised deployment",
    ],
    tech: ["Python", "FAISS", "ChromaDB", "CLIP", "Sentence-Transformers", "Groq", "Tesseract", "Streamlit", "Docker"],
    github: gh("MultiDocument-MultiLLM-Multimodal-RAG-Based-Financial-Document-Analysis-System-with-Semantic-Search"),
    file: "rag/pipeline.py",
    code: [
      "retriever = HybridRetriever(embedding=\"mpnet\", store=\"faiss\")",
      "chunks = retriever.retrieve(query, top_k=5)",
      "gen = RAGGenerator(provider=\"groq\", model=\"llama-3.3-70b\")",
      "answer = gen.generate_with_citations(query, chunks)",
    ],
  },
  {
    title: "Diffusion Transformers vs U-Net (REPA / REG)",
    label: "Generative AI",
    description:
      "A comparative study of diffusion architectures for class-conditional image generation on CIFAR-10. Implements a U-Net baseline, a DiT-style Scalable Interpolant Transformer with AdaLN, and the REPA and REG representation-alignment variants, trained with a flow-matching (velocity) objective.",
    highlights: [
      "Transformer reached comparable loss to U-Net with ~7× fewer parameters (32M vs 242M)",
      "Training-stability monitoring (gradient norms, loss variance) and CKNNA alignment metric",
      "Euler–Maruyama sampler; FID, Inception Score and precision/recall utilities",
    ],
    tech: ["PyTorch", "DiT / SiT", "U-Net", "Flow Matching", "AdaLN", "CIFAR-10"],
    github: gh("Comparative-Study-Diffusion-Models-UNet-vs-Transformer-with-Representation-Entanglement-CIFAR10"),
    file: "diffusion/train.py",
    code: [
      "model = SiT(hidden=384, depth=12, heads=6, classes=2)",
      "x_t = (1 - t) * x0 + t * noise",
      "loss = mse(model(x_t, t, y), noise - x0) + 0.5 * repa",
      "imgs = EulerMaruyama(steps=250).sample(model, labels)",
    ],
  },
];

export type ProjectCategory =
  | "AI / ML"
  | "Systems & HPC"
  | "Security"
  | "Compilers"
  | "Apps & Databases"
  | "Games";

export interface Project {
  title: string;
  description: string;
  tech: string[];
  category: ProjectCategory;
  year: number;
  github?: string;
  live?: string;
  team?: boolean;
}

export const projectCategories: ProjectCategory[] = [
  "AI / ML",
  "Systems & HPC",
  "Security",
  "Compilers",
  "Apps & Databases",
  "Games",
];

export const projects: Project[] = [
  // ---------------- AI / ML ----------------
  {
    title: "Multimodal RAG for PDF Analysis",
    description:
      "Parses text, images and tables from PDFs (PyMuPDF + EasyOCR), embeds them with MiniLM and CLIP into FAISS, and answers with Llama 3.3 70B using zero-shot, CoT, few-shot and few-shot-CoT prompting. Includes P@K/MAP/BLEU/ROUGE evaluation and t-SNE/UMAP visualisations.",
    tech: ["Python", "FAISS", "CLIP", "EasyOCR", "Groq", "Streamlit"],
    category: "AI / ML",
    year: 2026,
    github: gh("Multimodal-RAG-PDF-Document-Analysis-llama3-FAISS-CLIP-Embeddings"),
  },
  {
    title: "English → Urdu Neural Machine Translation",
    description:
      "A pre-norm Transformer built from scratch (learnable positional-encoding scale) compared against fine-tuned mBART-50. BPE tokenisation, label smoothing, cosine warmup, gradient clipping, nucleus sampling and sacreBLEU evaluation.",
    tech: ["PyTorch", "Transformers", "mBART-50", "BPE", "sacreBLEU"],
    category: "AI / ML",
    year: 2026,
    github: gh("English-to-Urdu-Neural-Machine-Translation-using-Transformer-mBart-FineTuning"),
  },
  {
    title: "Semantic Product Search & Reranking",
    description:
      "Dual-encoder neural relevance model on BERT (MiniLM) embeddings trained on Amazon's ESCI shopping-queries dataset, reaching NDCG@10 of 0.71 and MAP of 0.58, served through a Flask search UI.",
    tech: ["TensorFlow", "Sentence-BERT", "NLTK", "Flask"],
    category: "AI / ML",
    year: 2026,
    github: gh("Semantic-Product-Search-Neural-Reranking-BERT-ESCI-Flask"),
  },
  {
    title: "CycleGAN Face Photo ↔ Pencil Sketch",
    description:
      "Bidirectional unpaired image translation trained on 20,655 faces: ResNet generators, PatchGAN discriminators, LSGAN loss, FP16 mixed precision, replay buffer and cosine warm restarts.",
    tech: ["PyTorch", "CycleGAN", "PatchGAN", "Mixed Precision"],
    category: "AI / ML",
    year: 2026,
    github: gh("CycleGAN-Face-Photo-to-Pencil-Sketch-Bidirectional-Translation-PyTorch"),
  },
  {
    title: "PixelCNN, RowLSTM & DiagonalBiLSTM",
    description:
      "Autoregressive pixel-by-pixel image generators from the Pixel RNN paper, trained on CIFAR-10. RowLSTM achieved the best validation score at 7.30 bits/dim.",
    tech: ["PyTorch", "Masked Convolutions", "LSTM", "CIFAR-10"],
    category: "AI / ML",
    year: 2026,
    github: gh("PixelCNN-RowLSTM-DiagonalBiLSTM-Autoregressive-Image-Generation-for-CIFAR10"),
  },
  {
    title: "Shakespeare Next-Word Prediction",
    description:
      "LSTM, GRU and vanilla RNN language models with a 9-configuration ablation over hidden size, depth, dropout and cell type, plus temperature-controlled text generation.",
    tech: ["PyTorch", "LSTM", "GRU", "Ablation Study"],
    category: "AI / ML",
    year: 2026,
    github: gh("RNN-for-Shakespeare-Next-Word-Prediction-AblationStudy"),
  },
  {
    title: "Adaptive CNN for CIFAR-10",
    description:
      "Depth- and width-adaptive CNN with an ablation study over learning rate, batch size, filters and layers; 81.88% baseline test accuracy with confusion-matrix and feature-map analysis.",
    tech: ["PyTorch", "CNN", "scikit-learn", "Seaborn"],
    category: "AI / ML",
    year: 2026,
    github: gh("CNN-for-CIFAR10-Hyperparameter-AblationStudy"),
  },
  {
    title: "Legal Document NLP Pipeline",
    description:
      "OCR over 115 legal judgments, a custom tokenizer, GPU-accelerated CBOW Word2Vec in CuPy, extractive and abstractive (NER/POS/TF-IDF) summarisation with ROUGE scoring, and a Gradio app.",
    tech: ["CuPy", "Word2Vec", "spaCy", "Tesseract", "Gradio"],
    category: "AI / ML",
    year: 2025,
    github: gh("Legal-Documents-NLP-Pipeline-Summaries-Python-OCR-Gradio"),
  },
  {
    title: "RAG-Based GitHub Code Assistant",
    description:
      "Codebase Q&A over GitHub repositories with intent analysis, query expansion, context-aware generation, confidence scoring and session management with conversation history.",
    tech: ["Python", "ChromaDB", "GitPython", "Groq", "Llama 3", "Streamlit"],
    category: "AI / ML",
    year: 2025,
  },
  {
    title: "TORCS AI Racing Bot (DDPG)",
    description:
      "Deep Deterministic Policy Gradient agent controlling steering, throttle and brake in the TORCS simulator, with OU exploration noise, experience replay, stuck-recovery logic and telemetry analysis.",
    tech: ["Python", "DDPG", "Reinforcement Learning", "Gym"],
    category: "AI / ML",
    year: 2025,
    github: gh("TORCS-AI-Racing-Simulation-Bot-DDPG-Python"),
  },
  {
    title: "Ultimate Tic-Tac-Toe AI",
    description:
      "CSP-driven game AI combining minimax with alpha-beta pruning, forward checking, AC-3 and the MRV heuristic, with three difficulty levels in a Tkinter GUI.",
    tech: ["Python", "Minimax", "CSP", "Tkinter"],
    category: "AI / ML",
    year: 2025,
    github: gh("Ultimate-Tic-Tac-Toe-Python"),
  },
  {
    title: "Multi-Robot Path Planning",
    description:
      "Time-aware A* search with a Manhattan heuristic that plans for multiple robots while avoiding static walls and cyclically moving agents, replanning when blocked.",
    tech: ["Python", "A* Search", "Multi-Agent"],
    category: "AI / ML",
    year: 2025,
    github: gh("MultiRobot-Path-Finding-AStar-Search-Python"),
  },
  {
    title: "Smart Shelf Allocation (Genetic Algorithm)",
    description:
      "Evolves product-to-shelf assignments under 10+ constraints — capacity, refrigeration, hazardous isolation, accessibility, theft prevention — with tournament selection and Excel reporting.",
    tech: ["Python", "Genetic Algorithm", "pandas"],
    category: "AI / ML",
    year: 2025,
    github: gh("Smart-Shelf-Allocation-Genetic-Algorithm-Python"),
  },

  // ---------------- Systems & HPC ----------------
  {
    title: "SIMD Matrix Optimisation",
    description:
      "Matrix transposition + element-wise multiplication with AVX intrinsics, processing 8 floats per instruction for up to a 4× speedup over scalar code on 2048×2048 matrices.",
    tech: ["C", "AVX", "SIMD"],
    category: "Systems & HPC",
    year: 2025,
    github: gh("SIMD-Optimization-Matrix-Transposition-and-Multiplication-C"),
  },
  {
    title: "Parallel SSSP Updates in Dynamic Networks",
    description:
      "Incremental single-source shortest-path updates for large dynamic graphs (based on Khanda et al.), using MPI across nodes, OpenMP within them and METIS partitioning.",
    tech: ["C++", "MPI", "OpenMP", "METIS"],
    category: "Systems & HPC",
    year: 2025,
    team: true,
    github: gh("Parallel-Algorithm-for-Updating-Single-Source-Shortest-Paths-in-Large-Scale-Dynamic-Networks"),
  },
  {
    title: "Parallel Text Processing with pthreads",
    description:
      "Analyses a 2.6 GB UN corpus with 8 worker threads in a producer–consumer pipeline, thread-local aggregation and CPU-affinity pinning.",
    tech: ["C++", "pthreads", "CPU Affinity"],
    category: "Systems & HPC",
    year: 2025,
    github: gh("Analyzing-Large-Text-File-Pthreads-CPP"),
  },
  {
    title: "OpenCL Image Convolution",
    description:
      "Sobel-filter convolution benchmarked as scalar CPU code (OpenCV) versus parallel OpenCL GPU kernels with float4 vectorisation.",
    tech: ["C++", "OpenCL", "OpenCV"],
    category: "Systems & HPC",
    year: 2025,
    github: gh("Image-Convolution-Performance-Analysis-OpenCL-CPP"),
  },
  {
    title: "OpenMP Taylor-Series Rendering",
    description:
      "Serial vs parallel trigonometry using the math library and custom 1,500-term Taylor series, rendered as circles with SDL2 to visualise the benchmark.",
    tech: ["C++", "OpenMP", "SDL2"],
    category: "Systems & HPC",
    year: 2025,
    github: gh("Taylor-Series-Circle-Drawing-Performance-Analysis-OpenMP-CPP"),
  },
  {
    title: "Enterprise Network in Packet Tracer",
    description:
      "Multi-zone enterprise topology with OSPF, EIGRP and RIP, NAT, DHCP, ACLs and VPN for secure branch-to-data-centre communication. My most-starred repository.",
    tech: ["Cisco Packet Tracer", "OSPF", "EIGRP", "NAT", "VPN"],
    category: "Systems & HPC",
    year: 2025,
    github: gh("Enterprise-Network-Cisco-Packet-Tracer"),
  },
  {
    title: "Digital Counter in Proteus",
    description: "A pulse-driven digital counter circuit with a counter IC and 7-segment display, designed and simulated in Proteus.",
    tech: ["Proteus", "Digital Logic"],
    category: "Systems & HPC",
    year: 2024,
    github: gh("Digital-Counter-Proteus"),
  },

  // ---------------- Security ----------------
  {
    title: "SecureChat — PKI Chat System",
    description:
      "Console chat with X.509 mutual authentication, ephemeral Diffie-Hellman, AES-128, RSA signatures, salted SHA-256 passwords, replay protection and signed transcripts — verified with Wireshark.",
    tech: ["Python", "AES", "RSA", "Diffie-Hellman", "PKI", "MySQL"],
    category: "Security",
    year: 2025,
    github: gh("SecureChat-Application-AES-DH-RSA-SHA-PKI-Wireshark-MySQL-Python"),
  },
  {
    title: "PsycoSupport Cryptanalysis",
    description:
      "Intercepted a chatbot's traffic with Wireshark, broke its affine cipher with Al-Kindi frequency analysis, and derived the universal key formula (a = 2·mood + 1, b = 2·mood) to decrypt 100% of sessions.",
    tech: ["Python", "Wireshark", "Cryptanalysis"],
    category: "Security",
    year: 2025,
    github: gh("PsycoSupport-Cryptanalysis-AffineCipher-AlKindi-Python-Wireshark"),
  },

  // ---------------- Compilers ----------------
  {
    title: "LL(1) Parser in C",
    description:
      "Left factoring, left-recursion removal, FIRST/FOLLOW computation, parsing-table construction with conflict detection, and table-driven parsing with error recovery and traces.",
    tech: ["C", "Compiler Design"],
    category: "Compilers",
    year: 2025,
    github: gh("LL1-Parser-Compiler-Construction-C"),
  },
  {
    title: "Lexical Analyzer for a Custom Language",
    description:
      "Tokeniser with scoped symbol table and error reporting, plus Thompson NFA construction and subset-construction NFA→DFA conversion.",
    tech: ["Java", "NFA/DFA", "Compiler Design"],
    category: "Compilers",
    year: 2025,
    github: gh("Lexical-Analyzer-Custom-Language-Compiler-Construction-Java"),
  },
  {
    title: "JSON → Relational CSV Converter",
    description:
      "Flex/Bison parser that builds an AST from JSON, infers a relational schema and emits normalised CSV tables with primary/foreign keys.",
    tech: ["C", "Flex", "Bison", "AST"],
    category: "Compilers",
    year: 2025,
    github: gh("JSON-to-Relational-CSV-AST-FLEX-YACC-BISON"),
  },

  // ---------------- Apps & Databases ----------------
  {
    title: "StudySync — Student Task Manager",
    description:
      "Android app for courses, tasks and resources with offline-first MVVM: local SQLite synced to Firebase Firestore, Firebase Auth/Storage, FCM + OneSignal notifications and charts.",
    tech: ["Kotlin", "Firebase", "SQLite", "MVVM", "OneSignal"],
    category: "Apps & Databases",
    year: 2025,
    github: gh("StudySync-Student-Task-Manager-Android-Kotlin-XML-Firebase-Firestore-SQLite-WebAPI-FCM-OneSignal"),
  },
  {
    title: "PetroPulse — Web (MERN)",
    description:
      "Gas-station management web app with admin/employee/customer roles, inventory, sales and attendance tracking, loyalty programme and analytics dashboards.",
    tech: ["React", "TypeScript", "Express", "MongoDB", "JWT"],
    category: "Apps & Databases",
    year: 2025,
    team: true,
    github: gh("PetroPulse-Petrol-Station-Management-Sytem-Website-MERN-Stack"),
    live: "https://petro-pulse.vercel.app",
  },
  {
    title: "PetroPulse — Desktop (JavaFX)",
    description:
      "Layered JavaFX + MySQL system for stations, workers and schedules, fuel inventory, supplier orders, maintenance logs, transactions and loyalty points.",
    tech: ["Java", "JavaFX", "MySQL", "SceneBuilder"],
    category: "Apps & Databases",
    year: 2024,
    github: gh("Petrol-Station-Management-System-Java-JavaFX-SceneBuilder-MySQL"),
  },
  {
    title: "ConnectMe — Android UI",
    description:
      "Front-end of a social networking app in Kotlin/XML: authentication, profiles, feed and stories, direct messages with vanish mode, and search — tested with Espresso.",
    tech: ["Kotlin", "XML", "Android Studio", "Espresso"],
    category: "Apps & Databases",
    year: 2025,
    github: gh("ConnectMe-Application-FrontEnd-XML-Kotlin-AndroidStudio"),
  },
  {
    title: "Flex Trainer — Gym Management",
    description:
      "Windows Forms app on SQL Server with member, trainer, gym-owner and admin portals for workout and diet plans, session booking, feedback and reports.",
    tech: ["C#", "WinForms", "SQL Server", ".NET"],
    category: "Apps & Databases",
    year: 2024,
    github: gh("Gym-Desktop-Application-WinForms-CS-SQL"),
  },
  {
    title: "Library System — Multi-Storage",
    description:
      "Java OOP library manager that switches at runtime between file-based and MySQL persistence, with loans, extensions and late-fee tracking.",
    tech: ["Java", "OOP", "MySQL"],
    category: "Apps & Databases",
    year: 2024,
    github: gh("Library-Management-System-OOP-MultiStorage-Persistence-MySQL-Java"),
  },
  {
    title: "Library Management System (OOP)",
    description:
      "Console library system demonstrating inheritance, abstraction, interfaces and polymorphism across book and user types with fee calculation.",
    tech: ["Java", "OOP"],
    category: "Apps & Databases",
    year: 2024,
    github: gh("Library-Management-System-OOP-Java"),
  },
  {
    title: "Task Manager on Red-Black Trees",
    description:
      "Task and assignee management backed by red-black trees and a custom priority queue: shifting, priority updates and range search.",
    tech: ["C++", "Red-Black Trees", "Priority Queue"],
    category: "Apps & Databases",
    year: 2024,
    github: gh("Task-Management-System-RedBlackTrees-PriorityQueues-CPP"),
  },
  {
    title: "Cricket League Database",
    description:
      "SQL Server schema for players, teams, matches, stadiums and performances with 23 analytical queries using correlated subqueries, UNION, GROUP BY and HAVING.",
    tech: ["SQL Server", "T-SQL"],
    category: "Apps & Databases",
    year: 2024,
    github: gh("Cricket-League-SQL-Database-MSSQLServer"),
  },
  {
    title: "Suspension System ODE Analysis",
    description:
      "Models three shock absorbers as second-order ODEs, solves them symbolically with dsolve and compares damping behaviour to recommend the best option.",
    tech: ["MATLAB", "Differential Equations"],
    category: "Apps & Databases",
    year: 2025,
    github: gh("Suspension-System-Differential-Equations-MATLAB"),
  },
  {
    title: "Online Grocery Store Front-End",
    description: "Responsive storefront with product listings, cart and checkout flow built in plain HTML and CSS.",
    tech: ["HTML", "CSS"],
    category: "Apps & Databases",
    year: 2024,
    github: gh("Online-Grocery-Store-HTML-CSS"),
  },

  // ---------------- Games ----------------
  {
    title: "Multi-Threaded Pac-Man",
    description:
      "Pac-Man in C++/GLUT where the engine, UI and every ghost run on their own threads, synchronised with mutexes — including deadlock-free ghost-house exits.",
    tech: ["C++", "GLUT", "pthreads", "Synchronisation"],
    category: "Games",
    year: 2024,
    github: gh("Multi-Threaded-PACMAN-Synchronization-GLUT-CPP"),
  },
  {
    title: "Pac-Man in x86 Assembly",
    description: "Three levels with unique mazes, portals and score tracking, written in x86 assembly with the Irvine library.",
    tech: ["x86 Assembly", "Irvine32"],
    category: "Games",
    year: 2024,
    github: gh("PACMAN-Assembly-Irvine-Library"),
  },
  {
    title: "Tetris with SFML",
    description: "Classic Tetris with rotation, soft/hard drops, scoring and sound effects using the SFML multimedia library.",
    tech: ["C++", "SFML"],
    category: "Games",
    year: 2024,
    github: gh("TETRIS-SFML-CPP"),
  },
  {
    title: "Hangman",
    description: "Console word-guessing game supporting multi-word sessions, repeat-guess detection and a seven-strike gallows.",
    tech: ["C++"],
    category: "Games",
    year: 2024,
    github: gh("Hangman-CPP"),
  },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  importPath: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: Code2,
    importPath: "@core/languages",
    skills: [
      "Python", "C", "C++", "Java", "Kotlin", "C#", "TypeScript", "JavaScript",
      "SQL", "x86 Assembly", "Bash", "HTML/CSS", "PHP", "R", "MATLAB", "YAML",
    ],
  },
  {
    title: "Generative AI & NLP",
    icon: Brain,
    importPath: "@ai/generative",
    skills: [
      "RAG", "LLMs", "Prompt Engineering", "LangChain", "Transformers", "BERT",
      "CLIP", "mBART", "Diffusion (DiT)", "GANs", "Fine-Tuning", "Hugging Face",
      "Ollama", "Groq", "Embeddings", "Semantic Search", "Word2Vec", "NER / POS",
    ],
  },
  {
    title: "ML & Data Science",
    icon: FlaskConical,
    importPath: "@ai/ml",
    skills: [
      "PyTorch", "TensorFlow", "Keras", "Scikit-Learn", "NumPy", "Pandas", "SciPy",
      "Matplotlib", "Seaborn", "Plotly", "OpenCV", "MLflow", "Kaggle", "Google Colab",
    ],
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    importPath: "@cloud/devops",
    skills: [
      "Docker", "Docker Compose", "Kubernetes", "Helm", "AWS", "Terraform", "Ansible",
      "Jenkins", "GitHub Actions", "ArgoCD", "Prometheus", "Grafana", "Nginx",
      "SonarQube", "Trivy", "OWASP", "Vercel", "Render",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    importPath: "@data/stores",
    skills: [
      "SQL Server", "MySQL", "PostgreSQL", "MongoDB", "SQLite", "Redis",
      "Firebase", "ChromaDB", "FAISS",
    ],
  },
  {
    title: "Frameworks & Platforms",
    icon: Layout,
    importPath: "@tools/frameworks",
    skills: [
      "React", "Node.js", "Express", "FastAPI", "Flask", "Streamlit", "Gradio",
      ".NET", "WinForms", "JavaFX", "Android SDK", "Jetpack Compose", "Tailwind CSS",
      "Tesseract", "EasyOCR", "SFML", "OpenGL",
    ],
  },
  {
    title: "Parallel & HPC",
    icon: Cpu,
    importPath: "@systems/hpc",
    skills: [
      "OpenMP", "OpenCL", "MPI", "CUDA", "CuPy", "SIMD (AVX)", "pthreads",
      "Concurrency Control", "Thread Management",
    ],
  },
  {
    title: "Security & Networking",
    icon: Shield,
    importPath: "@sec/net",
    skills: [
      "PKI / X.509", "AES", "RSA", "Diffie-Hellman", "SHA-256", "JWT", "OAuth",
      "Wireshark", "Cisco Packet Tracer", "OSPF / EIGRP", "Socket Programming",
    ],
  },
  {
    title: "Tools & Practices",
    icon: Wrench,
    importPath: "@dev/tools",
    skills: [
      "Git & GitHub", "DVC", "Linux / Ubuntu", "VS Code", "Visual Studio", "Eclipse",
      "Android Studio", "Jupyter", "Postman", "Jira", "Trello", "Figma", "LaTeX",
      "Flex / Bison", "pytest", "JUnit", "Agile / Scrum", "REST APIs",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Education, honors, certifications                                   */
/* ------------------------------------------------------------------ */

export interface EducationEntry {
  institution: string;
  degree: string;
  duration: string;
  /** Rendered with a count-up animation. */
  score: { value: number; decimals: number; prefix: string; suffix: string };
  note?: string;
  highlight?: boolean;
  query: string;
}

export const education: EducationEntry[] = [
  {
    institution: "FAST NUCES, Islamabad",
    degree: "Bachelor of Science · Computer Science",
    duration: "Aug 2022 – Jun 2026",
    score: { value: 3.76, decimals: 2, prefix: "CGPA ", suffix: " / 4.00" },
    note: "Gold Medalist",
    highlight: true,
    query: "SELECT cgpa FROM results WHERE degree = 'BS CS';",
  },
  {
    institution: "APSACS, Rawalpindi",
    degree: "Intermediate · Pre-Engineering",
    duration: "Jul 2020 – Jul 2022",
    score: { value: 1058, decimals: 0, prefix: "Marks ", suffix: " / 1100" },
    query: "SELECT marks FROM results WHERE exam = 'HSSC';",
  },
  {
    institution: "APSACS, Rawalpindi",
    degree: "Matriculation · Science",
    duration: "Apr 2018 – Mar 2020",
    score: { value: 1073, decimals: 0, prefix: "Marks ", suffix: " / 1100" },
    query: "SELECT marks FROM results WHERE exam = 'SSC';",
  },
];

export type HonorIcon = "trophy" | "award" | "medal";

export const honors: { text: string; icon: HonorIcon; tag: string }[] = [
  {
    text: "Gold Medalist & Rector's List of Honors, FAST NUCES — Fall 2024, Spring 2025, Fall 2025, Spring 2026",
    icon: "trophy",
    tag: "RECTOR",
  },
  { text: "Dean's List of Honors, FAST NUCES — Fall 2023, Spring 2024", icon: "award", tag: "DEAN" },
  { text: "Honorary Award for Intermediate result, ICAP — Mar 2023", icon: "medal", tag: "ICAP" },
  { text: "Merit-Based Scholarship for HSSC result, FBISE — Jan 2023", icon: "medal", tag: "MERIT" },
  { text: "Full Merit Scholarship for Matriculation, APSACS — Jun 2020", icon: "medal", tag: "SCHOLAR" },
  { text: "Bronze Medalist, International Kangaroo Mathematics Contest (KSF) — Nov 2013", icon: "medal", tag: "IKMC" },
];

export const certifications = [
  { name: "AWS Cloud Foundations", issuer: "AWS Academy", tag: "AWS" },
  { name: "DevOps · CI/CD · Trello Project Management", issuer: "Udemy", tag: "DEVOPS" },
  { name: "National Skills Competency Test — 99.6 Percentile", issuer: "HEC", tag: "NSCT" },
];

/** Count of public, original GitHub repositories (excludes profile/portfolio repos and forks). */
export const PUBLIC_REPO_COUNT = 40;
