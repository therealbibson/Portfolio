import { Project, SkillCategory, Service, TimelineItem } from './types';
import DigitalPearlsImg from './assets/images/digitalpearlsimg.jpg';
import CentricLabsImg from './assets/images/centriclabsimg.svg';
import PayBridgeImg from './assets/images/paybridgeimg.svg';
import SafeBiteImg from './assets/images/safebiteimg.jpg';
import HustlrImg from './assets/images/hustlrimg.jpg';
import SpendwiseApp from './assets/images/spendwiseapp.jpg';
import ReviewbotImg from './assets/images/reviewbotimg.jpg';
import CoverLetterTailorImg from './assets/images/coverlettertailorimg.svg';
import RecipeFinderImg from './assets/images/recipefinderimg.svg';

export const PERSONAL_INFO = {
  name: "Usman Abeeb",
  title: "Full-Stack Developer & Software Engineer",
  roles: ["Frontend Developer", "Backend Engineer", "Mobile Developer", "AI Integration"],
  bio: "I build responsive web applications, reliable backend systems, and cross-platform mobile apps. I focus on clean code, intuitive user experience, and practical AI implementations.",
  summary: "Full-Stack Developer with 3+ years of experience building responsive web frontends, scalable REST APIs, and cross-platform mobile apps. Proficient in TypeScript, React, Next.js, Node.js, and React Native with practical experience integrating LLM APIs into production applications.",
  email: "uabeeb3@gmail.com",
  location: "Lagos, Nigeria (Remote Worldwide)",
  github: "https://github.com/therealbibson",
  linkedin: "https://linkedin.com/in/usman-abeeb-9a998a279",
  twitter: "https://x.com/theRealBibson",
  experienceYears: 3,
  projectsCompleted: 15,
  resumeUrl: "#",
};

export const SERVICES: Service[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Designing and building fast, responsive, and accessible web interfaces with clean architecture and modern UX patterns.",
    icon: "Layout",
    bullets: [
      "Modern React and Next.js applications",
      "Tailwind CSS for sleek, maintainable styling",
      "Interactive data visualizations and UI state management",
      "Responsive design across mobile, tablet, and desktop",
      "Performance optimization and core web vitals"
    ]
  },
  {
    id: "backend",
    title: "Backend & API Engineering",
    description: "Building scalable backend services, secure RESTful APIs, and data persistence layers that handle real-world traffic.",
    icon: "Server",
    bullets: [
      "Node.js and Express server architectures",
      "PostgreSQL, MongoDB, and relational schema design",
      "Authentication and authorization (JWT, OAuth, RBAC)",
      "Redis caching and performance optimization",
      "Containerization with Docker"
    ]
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    description: "Creating cross-platform mobile applications with smooth native feel and offline-ready architectures.",
    icon: "Smartphone",
    bullets: [
      "Cross-platform iOS and Android apps with React Native & Expo",
      "Offline-first local storage using SQLite",
      "Hardware and sensor integrations (Camera, Biometrics, GPS)",
      "Clean UI component design and responsive mobile layouts",
      "App Store and Play Store deployment and updates"
    ]
  },
  {
    id: "ai",
    title: "AI & LLM Integration",
    description: "Incorporating modern generative AI capabilities into real applications to automate workflows and enhance user experiences.",
    icon: "Bot",
    bullets: [
      "Integration with Gemini, Claude, and OpenAI APIs",
      "Structured prompt engineering and schema validation",
      "RAG workflows and vector database querying",
      "Practical agentic workflows and automated assistance",
      "Monitoring, evaluation and continuous improvement of AI features"
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    icon: "Layers",
    description: "Building clean, interactive, and responsive web user interfaces.",
    items: [
      { name: "TypeScript / JavaScript", level: "Advanced", icon: "Code" },
      { name: "React / Next.js", level: "Advanced", icon: "Cpu" },
      { name: "Tailwind CSS", level: "Advanced", icon: "Wind" },
      { name: "HTML5 & CSS3", level: "Advanced", icon: "Sparkles" },
      { name: "State Management (Zustand / Redux)", level: "Proficient", icon: "Activity" }
    ]
  },
  {
    title: "Backend & Databases",
    icon: "Database",
    description: "Architecting reliable server backends, APIs, and data stores.",
    items: [
      { name: "Node.js / Express.js", level: "Advanced", icon: "Terminal" },
      { name: "PostgreSQL", level: "Proficient", icon: "HardDrive" },
      { name: "MongoDB", level: "Proficient", icon: "Database" },
      { name: "RESTful APIs", level: "Advanced", icon: "Shuffle" },
      { name: "Redis & Caching", level: "Proficient", icon: "Zap" },
      { name: "Docker", level: "Proficient", icon: "Cloud" }
    ]
  },
  {
    title: "Mobile",
    icon: "Smartphone",
    description: "Crafting cross-platform apps for mobile devices.",
    items: [
      { name: "React Native", level: "Proficient", icon: "Smartphone" },
      { name: "Expo Ecosystem", level: "Advanced", icon: "Zap" },
      { name: "SQLite (Local Storage)", level: "Proficient", icon: "Save" }
    ]
  },
  {
    title: "AI & Developer Tools",
    icon: "BrainCircuit",
    description: "Leveraging modern tooling and practical AI models.",
    items: [
      { name: "LLM APIs (Gemini, Claude, OpenAI)", level: "Advanced", icon: "Bot" },
      { name: "Prompt Engineering", level: "Advanced", icon: "Lightbulb" },
      { name: "Git & GitHub", level: "Advanced", icon: "Workflow" },
      { name: "Linux / Terminal", level: "Proficient", icon: "Terminal" }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "Centric Labs",
    title: "Centric Labs - Company Website & Online Store",
    description: "A full company website and online store for phones, laptops and gadgets — with payments, orders, stock and a complete admin dashboard.",
    category: "Webapp",
    techStack: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/therealbibson/CentricLabs",
    projectUrl: "https://centric-labs-frontend.vercel.app/",
    image: CentricLabsImg,
    details: [
      "Built a combined company website and ecommerce store (Home, Shop, Services, About, Contact) with a mobile-app experience on phones and a full website layout on desktop.",
      "Implemented checkout with Paystack, Flutterwave, bank transfer and pay-on-delivery, plus customer accounts, saved addresses, order tracking and stock management that stays accurate under poor network conditions.",
      "Built a complete admin dashboard for products, orders, customers and site settings, with role-based access (customer, admin, super admin) and JWT authentication."
    ]
  },
  {
    id: "Digital Pearls",
    title: "Digital Pearls - Technology Advisory",
    description: "A Precision Architecture for High-Stakes Technology.",
    category: "Website",
    techStack: ["Next.js", "TypeScript", "Node.js", "Tailwind CSS"],
    github: "https://github.com/therealbibson/Digital-Pearls",
    projectUrl: "https://digitalpearls.vercel.app/",
    image: DigitalPearlsImg,
    details: [
      "Designed a premium landing experience that clearly communicates technology advisory services, enterprise value, and conversion-focused messaging.",
      "Built responsive sections for service positioning, brand storytelling, and client-facing credibility to support a high-trust advisory identity.",
      "Implemented a clean frontend architecture using Next.js, TypeScript, and Tailwind CSS for a polished, scalable presentation layer."
    ]
  },
  {
    id: "Hustlr",
    title: "Hustlr",
    description: "Launch your online shop in 5 minutes. Get payments, manage orders, and deliver anywhere in Nigeria — all in one place.",
    category: "Webapp",
    techStack: ["Next.js", "TypeScript", "Node.js", "Express.js", "Tailwind CSS", "MongoDB"],
    github: "https://github.com/therealbibson/hustlr",
    projectUrl: "https://www.hustlr.shop/",
    image: HustlrImg,
    details: [
      "Built a merchant-first e-commerce platform that lets businesses launch online shops quickly with order, payment, and delivery tooling in one system.",
      "Designed storefront and business flows around Nigerian market needs, including store setup, catalog management, and order processing experiences.",
      "Implemented the backend with secure API patterns, role-aware access, and deployment-ready infrastructure using Node.js, Express, MongoDB, and Docker."
    ]
  },
  {
    id: "SafeBite",
    title: "SafeBite - Food Delivery App",
    description: "The fastest delivery in town — bringing your favorite flavors right to your doorstep.",
    category: "Webapp",
    techStack: ["React", "Node.js", "Tailwind CSS", "Express.js", "MongoDB", "JavaScript"],
    github: "https://github.com/therealbibson/SafeBites",
    projectUrl: "https://safe-bites-cyan.vercel.app/",
    image: SafeBiteImg,
    details: [
      "Created a food ordering experience with restaurant browsing, item selection, and checkout flows optimized for quick, mobile-first transactions.",
      "Built a responsive interface that surfaces menu items, delivery context, and customer-friendly interactions for a modern local delivery brand.",
      "Integrated the frontend and backend into a cohesive delivery workflow with scalable API routes and data handling for menus, orders, and customer sessions."
    ]
  },
  {
    id: "PayBridge",
    title: "PayBridge - Stablecoin Supplier Payments",
    description: "Pay overseas suppliers in their local stablecoin. Connect your wallet, get a live FX quote, and settle in seconds on Celo — fully non-custodial.",
    category: "Webapp",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Celo", "wagmi", "viem"],
    github: "https://github.com/therealbibson/supplier-pay-agent",
    projectUrl: "https://paybridge-iota.vercel.app/",
    image: PayBridgeImg,
    details: [
      "Built a non-custodial payment app on Celo mainnet: connecting a wallet shares only the public address, approvals are exact-amount only, and funds move directly from the payer's wallet to the supplier.",
      "Integrated Textile FX quotes so users can pay across seven stablecoins (USDT, cNGN, IDRX, wBRL, wARS, wMXN, wCOP) with live rates, firm-quote error handling, and direct same-coin transfers with no swap fee.",
      "Designed a MiniPay-style wallet interface with send, receive, swap and live on-chain transaction history, plus an attribution tag on every transaction for traceable usage."
    ]
  },
  {
    id: "Spendwise",
    title: "Spendwise - MiniApp Wallet",
    description: "Track your expenses, set budgets, and gain insights into your spending habits with our intuitive finance management tool.",
    category: "Mobile",
    techStack: ["React", "JavaScript", "Tailwind CSS", "Celo Builders"],
    github: "https://github.com/therealbibson/SpendWise-Miniapp",
    projectUrl: "https://spend-wise-miniapp.vercel.app/",
    image: SpendwiseApp,
    details: [
      "Designed a personal finance mini-app focused on expense tracking, budget awareness, and simple daily money management for users on the go.",
      "Built an intuitive dashboard and transaction workflow that makes it easy to review spending patterns and understand financial habits at a glance.",
      "Delivered a lightweight, mobile-friendly experience using React and wallet-oriented web patterns tailored for accessible, quick financial interactions."
    ]
  },
  {
    id: "Reviewbot AI",
    title: "Reviewbot AI",
    description: "An evidence-based review system for Celo and AskBots — an on-chain auditor for AI agents on Celo.",
    category: "AI",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Celo Builders"],
    github: "https://github.com/therealbibson/ReviewBot.cole",
    projectUrl: "https://reviewbot-celo.onrender.com/",
    image: ReviewbotImg,
    details: [
      "Developed a Celo-focused review platform for evaluating AI agent outputs with structured evidence, reasoning checks, and user trust signals.",
      "Built review workflows that compare outputs, highlight risks, and present findings in a clear, audit-friendly interface for both developers and stakeholders.",
      "Created a polished frontend experience with actionable reporting, markdown-based result rendering, and a strong emphasis on transparent AI evaluation."
    ]
  },
  {
    id: "AI Cover Letter Tailor",
    title: "AI Cover Letter Tailor",
    description: "Paste a job description and your CV, get a tailored cover letter in seconds — with copy, download and print built in.",
    category: "AI",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Gemini API"],
    github: "https://github.com/therealbibson/cover-letter-tailor",
    projectUrl: "https://cover-letter-tailor.vercel.app/",
    image: CoverLetterTailorImg,
    details: [
      "Built a dead-simple one-page tool: job description plus CV in, tailored cover letter out, with tone controls and one-click copy, download and print.",
      "Integrated Gemini with automatic model fallbacks so generation keeps working even when a model is unavailable.",
      "Added CV upload with text extraction for PDF, DOCX, TXT and Markdown files, with no sign-up or database needed."
    ]
  },
  {
    id: "Recipe Finder",
    title: "Recipe Finder",
    description: "Tell it what ingredients you have and it returns three recipes you can actually cook, with have-vs-need lists and clear steps.",
    category: "AI",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Gemini API", "Groq"],
    github: "https://github.com/therealbibson/recipe-finder",
    projectUrl: "https://recipe-finder-ten-weld.vercel.app/",
    image: RecipeFinderImg,
    details: [
      "Built a one-page cooking assistant that turns the ingredients you have into exactly three recipes, split into what you have and what you still need.",
      "Engineered a provider fallback chain (Gemini, then Groq, then a built-in recipe library) so a valid request never returns an error.",
      "Added servings, max-time, diet and cuisine controls with copy and print support, no account required."
    ]
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: "lead-dev",
    period: "2024 - Present",
    title: "Full-Stack Software Engineer",
    organization: "Tech Solutions & Engineering",
    description: "Architecting full-stack web applications, designing scalable REST APIs, and integrating modern AI capabilities into client-facing products.",
    bullets: [
      "Architected full-stack web applications using React, TypeScript, and Node.js with PostgreSQL persistence.",
      "Designed secure RESTful APIs with JWT authentication, Redis caching, and integrated Gemini LLM workflows for automated data parsing."
    ],
    type: "experience",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "LLM APIs"]
  },
  {
    id: "freelance-fullstack",
    period: "2022 - 2024",
    title: "Full-Stack & Mobile Developer",
    organization: "Freelance & Startup Projects",
    description: "Collaborated with clients to build responsive web applications, mobile apps with offline support, and backend API integrations.",
    bullets: [
      "Built cross-platform iOS and Android mobile apps using React Native and Expo with offline-first SQLite synchronization.",
      "Engineered responsive client dashboards and integrated third-party payment and messaging APIs."
    ],
    type: "freelance",
    tech: ["React Native", "Expo", "Express.js", "Tailwind CSS", "MongoDB", "SQLite"]
  },
  {
    id: "senior-front",
    period: "2021 - 2022",
    title: "Frontend Developer",
    organization: "Digital Interface Studio",
    description: "Developed modern, accessible UI components, optimized web vitals, and implemented responsive layouts with modern JavaScript and React.",
    bullets: [
      "Developed modular, accessible UI components and optimized Core Web Vitals to deliver sub-second page loads."
    ],
    type: "experience",
    tech: ["React", "JavaScript", "CSS3 / Sass", "Tailwind CSS", "Git"]
  }
];

export const PROMPT_PLAYGROUND_TEMPLATES: any[] = [];
export const TESTIMONIALS: any[] = [];
