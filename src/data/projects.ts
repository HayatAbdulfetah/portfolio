import { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    slug: "afya-digital-healthcare-platform",
    title: "Afya — Digital Healthcare Platform",
    subtitle: "Patient-Owned Health & Clinical Workflows",
    category: "Frontend & UI",
    context: "A2SV Frontend Engineering Internship",
    status: "Internship",
    featured: true,
    shortDescription:
      "Contributed to frontend architecture, Next.js routing, landing page, patient-owned health data views, clinical encounters, and offline-first vitals tracking UI.",
    problemAndOverview:
      "Clinical teams and patients need dependable digital health interfaces that keep records clear and accessible even in low-connectivity settings. During my frontend engineering internship at A2SV, I worked with the engineering team on Afya to build clear, structured patient and clinical workflows.",
    roleAndContributions: [
      "Contributed to frontend architecture and Next.js App Router navigation flows.",
      "Built the responsive landing page with structured visual hierarchy and refined hover interactions.",
      "Implemented UI views for patient-owned health data and clinical encounter workflows.",
      "Created offline-first vitals tracking interface states to keep data entry reliable.",
    ],
    architectureSummary:
      "Built on Next.js and React with strongly typed TypeScript interfaces and utility-first Tailwind CSS styling, organized into modular clinical and patient-facing UI components.",
    keyFeatures: [
      "Next.js routing & landing page",
      "Patient-owned health data views",
      "Clinical encounters workflow UI",
      "Offline-first vitals tracking interface",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    previewType: "afya",
  },
  {
    slug: "role-based-management-system",
    title: "Role-Based Management System",
    subtitle: "Multi-Role Dashboards & Attendance Platform",
    category: "Full-Stack",
    context: "Full-Stack Web Application",
    status: "Completed",
    featured: true,
    shortDescription:
      "Full-stack multi-role platform featuring dedicated Admin, Supervisor, and User dashboards, JWT authentication, attendance tracking, member management, and light/dark themes.",
    problemAndOverview:
      "Organizations managing teams across multiple permission tiers need strict separation between administrative controls, supervisory oversight, and daily member workflows. This full-stack system enforces role-based access end-to-end across React views and Express APIs.",
    roleAndContributions: [
      "Built dedicated React dashboards tailored to Admin, Supervisor, and User roles.",
      "Implemented JWT authentication and protected backend authorization middleware.",
      "Developed attendance tracking, member management flows, and light/dark theme support.",
    ],
    architectureSummary:
      "Client-server architecture pairing a React and Tailwind CSS frontend with a Node.js and Express REST API, stateless JWT verification, and MongoDB Atlas persistence.",
    keyFeatures: [
      "Admin, Supervisor & User dashboards",
      "JWT authentication & RBAC guards",
      "Attendance tracking & member management",
      "Light and dark theme support",
    ],
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "JWT",
    ],
    previewType: "rbac",
  },
  {
    slug: "flora-and-co-ecommerce-platform",
    title: "Flora&Co. — E-Commerce Platform",
    subtitle: "Storefront, Admin, AI Assistance & Delivery Portal",
    category: "Full-Stack",
    context: "Collaborative Full-Stack Build",
    status: "Collaborative",
    featured: true,
    shortDescription:
      "Collaborative full-stack e-commerce platform with authentication, shopping cart, admin dashboard, AI assistance, and a dedicated delivery portal with Proof of Delivery photo capture.",
    problemAndOverview:
      "Modern e-commerce workflows extend beyond storefront browsing to order fulfillment and verified last-mile delivery. Flora&Co. connects customer shopping, AI-assisted discovery, admin catalog management, and delivery confirmation in one full-stack system.",
    roleAndContributions: [
      "Collaborated across frontend UI components and TypeScript client state flows.",
      "Built and integrated authenticated storefront, shopping cart, and admin dashboard workflows.",
      "Contributed to AI-assisted product discovery and delivery portal Proof of Delivery photo capture.",
    ],
    architectureSummary:
      "Full-stack TypeScript and React client connected to a Node.js and Express backend modeled with Mongoose schemas on MongoDB.",
    keyFeatures: [
      "Authentication & shopping cart",
      "Admin management dashboard",
      "AI-assisted shopping support",
      "Delivery portal with Proof of Delivery photo capture",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
    ],
    previewType: "flora",
  },
  {
    slug: "gasha-safe-space",
    title: "Gasha Safe Space",
    subtitle: "Accessible Support & Reporting Interface",
    category: "Frontend & UI",
    context: "Collaborative Social Impact Platform",
    status: "Collaborative",
    featured: true,
    shortDescription:
      "Collaborative platform focused on GBV reporting and safe-space resources, built with accessible, calm, user-centered interface improvements and clear navigation.",
    problemAndOverview:
      "Digital safe-space and support platforms must prioritize clarity, calm visual pacing, and accessibility so visitors can locate resources and reporting pathways without cognitive friction or confusion.",
    roleAndContributions: [
      "Collaborated on frontend interface improvements with strong focus on accessibility and usability.",
      "Refined layout structure, readable typography, and clear resource navigation paths.",
      "Ensured responsive, predictable behavior across desktop and mobile devices while keeping sensitive details private.",
    ],
    architectureSummary:
      "Component-driven React and TypeScript frontend styled with Tailwind CSS, emphasizing accessible semantic landmarks, clear contrast, and low-friction navigation.",
    keyFeatures: [
      "Accessible, calm interface design",
      "Clear safe-space resource navigation",
      "User-centered form ergonomics",
      "Responsive cross-device layout",
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    previewType: "gasha",
  },
  {
    slug: "pennywise-personal-finance",
    title: "Pennywise — Personal Finance Management",
    subtitle: "Budgeting, Transactions & Savings Workspace",
    category: "Full-Stack",
    context: "In Progress / Under Development",
    status: "In Progress",
    featured: true,
    shortDescription:
      "Personal finance tracking application currently under development featuring financial overview dashboards, transaction tracking, budgeting, savings goals, and dark/light themes.",
    problemAndOverview:
      "Managing everyday expenses, category budgets, and savings targets often feels fragmented across spreadsheets. Pennywise brings overview visibility, transaction tracking, and savings planning into a single focused workspace.",
    roleAndContributions: [
      "Designing and developing the financial overview dashboard and navigation architecture.",
      "Building transaction logging, budget allocation, and savings goal tracking modules.",
      "Implementing consistent dark and light themes with clear visual hierarchy.",
    ],
    architectureSummary:
      "Built with Next.js App Router, React, TypeScript, and Tailwind CSS using modular domain components and theme-aware design tokens.",
    keyFeatures: [
      "Financial overview dashboard",
      "Transaction & budget tracking",
      "Savings goals workspace",
      "Dark and light theme parity",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    previewType: "pennywise",
  },
  {
    slug: "bootcamp-management-system",
    title: "Bootcamp Management System",
    subtitle: "ASTU MSJ Summer Bootcamp — 2nd Place",
    category: "Full-Stack",
    context: "ASTU MSJ Summer Bootcamp Team Project",
    status: "Team Project",
    featured: false,
    shortDescription:
      "2nd-place team project built with React, Express, MongoDB, and Nodemailer to coordinate bootcamp participants, sessions, and automated notifications.",
    problemAndOverview:
      "Coordinating summer bootcamp cohorts, participant records, and email communications manually creates bottlenecks for organizers. Our team built an integrated portal that placed second at the ASTU MSJ Summer Bootcamp.",
    roleAndContributions: [
      "Collaborated in a team build to design React views and participant management flows.",
      "Integrated Express and MongoDB workflows alongside Nodemailer notification support.",
    ],
    architectureSummary:
      "Full-stack JavaScript application combining a React frontend with an Express REST backend, MongoDB persistence, and Nodemailer email dispatch.",
    keyFeatures: [
      "2nd Place — ASTU MSJ Summer Bootcamp",
      "Participant & cohort management",
      "Automated email notifications via Nodemailer",
    ],
    technologies: ["React", "Express", "MongoDB", "Nodemailer"],
    previewType: "bootcamp",
  },
  {
    slug: "openpath",
    title: "OpenPath",
    subtitle: "Containerized Collaborative Platform",
    category: "Full-Stack",
    context: "Collaborative Full-Stack Project",
    status: "Collaborative",
    featured: false,
    shortDescription:
      "Collaborative full-stack platform built with React, shadcn/ui, Node.js, and Docker Compose for reproducible local and team workflows.",
    problemAndOverview:
      "OpenPath brings together modern accessible UI primitives and containerized backend services so teams can run and iterate on the full stack consistently across environments.",
    roleAndContributions: [
      "Built accessible frontend views using React and shadcn/ui component primitives.",
      "Collaborated on Node.js service integration and Docker Compose container setup.",
    ],
    architectureSummary:
      "Multi-service web stack pairing React and shadcn/ui on the client with Node.js backend services orchestrated via Docker Compose.",
    keyFeatures: [
      "Accessible shadcn/ui component system",
      "Node.js backend service integration",
      "Docker Compose multi-container setup",
    ],
    technologies: ["React", "shadcn/ui", "Node.js", "Docker Compose"],
    previewType: "openpath",
  },
  {
    slug: "aisyncso",
    title: "AiSyncSo",
    subtitle: "Bilingual LTR/RTL Frontend & QA",
    category: "Frontend & UI",
    context: "Frontend Layout & QA Engineering",
    status: "Completed",
    featured: false,
    shortDescription:
      "Bilingual English/Arabic (LTR/RTL) frontend layout fixes, mobile responsiveness improvements, and cross-viewport QA testing.",
    problemAndOverview:
      "Supporting both English (LTR) and Arabic (RTL) layouts requires directional mirroring, balanced spacing, and careful mobile testing so neither language breaks alignment or readability.",
    roleAndContributions: [
      "Resolved directional LTR/RTL layout alignment issues across English and Arabic views.",
      "Improved mobile responsiveness and conducted structured cross-device QA testing.",
    ],
    architectureSummary:
      "Directional-aware frontend styling and responsive layout refinements validated across desktop and mobile viewports in both LTR and RTL modes.",
    keyFeatures: [
      "English/Arabic LTR & RTL layout parity",
      "Mobile responsiveness fixes",
      "Cross-viewport QA verification",
    ],
    technologies: ["HTML5", "CSS3", "Responsive Design", "RTL/LTR QA"],
    previewType: "aisyncso",
  },
  {
    slug: "course-and-task-manager-rest-apis",
    title: "Course Management & Task Manager REST APIs",
    subtitle: "MVC Backend Services with MongoDB Atlas",
    category: "Backend & APIs",
    context: "Backend & API Engineering",
    status: "Completed",
    featured: false,
    shortDescription:
      "Express.js and MongoDB Atlas REST APIs featuring schema validation, filtering, sorting, pagination, and clean MVC architecture.",
    problemAndOverview:
      "Production backend services require predictable query behavior, strict request validation, and maintainable separation between routes, controllers, and data models.",
    roleAndContributions: [
      "Architected Express.js endpoints following clean Model-View-Controller separation.",
      "Implemented Mongoose schema validation, query filtering, sorting, and pagination.",
    ],
    architectureSummary:
      "Node.js and Express.js backend structured around modular MVC layers connected to MongoDB Atlas with schema-level validation and query utilities.",
    keyFeatures: [
      "MVC folder & route architecture",
      "Schema validation & error handling",
      "Filtering, sorting & pagination",
    ],
    technologies: ["Node.js", "Express.js", "MongoDB Atlas", "Mongoose"],
    previewType: "rest-apis",
  },
  {
    slug: "blockchain-based-voting-system",
    title: "Blockchain-Based Voting System",
    subtitle: "Transparent Ballot Integrity Prototype",
    category: "Full-Stack",
    context: "Systems & Web Engineering",
    status: "Completed",
    featured: false,
    shortDescription:
      "Decentralized voting application exploring transparent ballot integrity, verifiable vote state, and approachable voter-facing workflows.",
    problemAndOverview:
      "Digital election prototypes need tamper-evident ballot recording paired with clear user-facing verification steps so voters can cast and audit ballots with confidence.",
    roleAndContributions: [
      "Designed the voter workflow interface and ballot submission flow.",
      "Structured decentralized ledger verification logic to preserve ballot integrity.",
    ],
    architectureSummary:
      "Web voting interface paired with decentralized ledger state concepts for verifiable ballot recording and inspection.",
    keyFeatures: [
      "Tamper-evident ballot integrity model",
      "Clear voter workflow UI",
      "Verifiable vote state flow",
    ],
    technologies: ["JavaScript", "HTML5", "CSS3", "Blockchain Concepts"],
    previewType: "voting",
  },
  {
    slug: "kawaii-todo-list",
    title: "Kawaii Todo List",
    subtitle: "Typed Vanilla TypeScript MVC App",
    category: "Frontend & UI",
    context: "Frontend Architecture Practice",
    status: "Completed",
    featured: false,
    shortDescription:
      "Strictly typed Vanilla TypeScript MVC task manager with LocalStorage persistence and expressive, lightweight daily interaction.",
    problemAndOverview:
      "Building clean state management without heavy frameworks demonstrates strong core TypeScript and DOM architecture skills while keeping the task experience fast and offline-ready.",
    roleAndContributions: [
      "Structured the application using a strictly typed Vanilla TypeScript MVC pattern.",
      "Implemented LocalStorage persistence and responsive task management interactions.",
    ],
    architectureSummary:
      "Zero-framework Vanilla TypeScript application organized into Model, View, and Controller modules backed by browser LocalStorage.",
    keyFeatures: [
      "Strict Vanilla TypeScript MVC",
      "LocalStorage persistence",
      "Lightweight responsive UI",
    ],
    technologies: ["TypeScript", "HTML5", "CSS3", "LocalStorage"],
    previewType: "kawaii",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const secondaryProjects = projects.filter((p) => !p.featured);
