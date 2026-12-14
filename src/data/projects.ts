import { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    slug: "afya-health-platform",
    title: "Afya — Health Platform",
    subtitle: "Patient-Owned Health & Clinical Workflows",
    category: "Healthcare Web Platform",
    context: "A2SV Frontend Development Internship",
    status: "Collaborative",
    featured: true,
    shortDescription:
      "Frontend contributions to a digital health platform supporting patient-owned health records, clinical encounters, and offline-first vitals tracking.",
    fullDescription:
      "During my frontend development internship at A2SV, I worked alongside a software engineering team on Afya—a health platform centered on patient-owned health data and reliable clinical workflows. My work focused on building clear, responsive frontend interfaces and interactive flows.",
    roleAndContributions: [
      "Developed the landing page layout, visual hierarchy, and responsive sections.",
      "Implemented frontend views supporting patient-owned health data and clinical encounter workflows.",
      "Built UI components for offline-first vitals tracking so core interactions stay clear and structured.",
      "Added subtle motion transitions and hover interactions while maintaining responsive behavior across screen sizes.",
    ],
    highlights: [
      "Landing page implementation",
      "Patient-owned health data UI",
      "Clinical encounters interface",
      "Offline-first vitals tracking flows",
    ],
    technologies: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"],
    previewType: "afya",
  },
  {
    slug: "pennywise-personal-finance",
    title: "Pennywise",
    subtitle: "Personal Finance Management",
    category: "Personal Finance Application",
    context: "Independent Product Build",
    status: "In Development",
    featured: true,
    shortDescription:
      "A personal finance workspace currently in development for tracking transactions, planning budgets, and organizing savings goals with dual-theme support.",
    fullDescription:
      "Pennywise is an ongoing personal finance application designed to make everyday budgeting straightforward. The interface separates spending visibility, category budgets, and savings progress into calm, scannable views across both light and dark modes.",
    roleAndContributions: [
      "Designing and building the primary dashboard overview for quick financial clarity.",
      "Structuring transaction logging, category budgeting, and savings management workflows.",
      "Implementing consistent light and dark theme support with accessible color contrast.",
    ],
    highlights: [
      "Overview dashboard",
      "Transaction & budget tracking",
      "Savings management",
      "Light and dark theme system",
    ],
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    previewType: "pennywise",
  },
  {
    slug: "luxecart-ecommerce-platform",
    title: "LUXECART — E-commerce Platform",
    subtitle: "Full-Stack Storefront & Admin System",
    category: "Full-Stack Web Application",
    context: "Technical Bootcamp Project",
    status: "Completed",
    featured: true,
    shortDescription:
      "A full-stack e-commerce application featuring user authentication, shopping cart workflows, AI-assisted product discovery, and an admin management dashboard.",
    fullDescription:
      "Built during an intensive full-stack development bootcamp, LUXECART brings together a responsive storefront, authenticated user sessions, cart and order flows, AI assistance, and an administrative dashboard backed by Node.js, Express, and MongoDB.",
    roleAndContributions: [
      "Developed responsive storefront interfaces and interactive cart workflows in React and TypeScript.",
      "Built and integrated backend endpoints with Node.js, Express.js, and MongoDB.",
      "Implemented user authentication flows, admin dashboard controls, and AI assistance integration.",
    ],
    highlights: [
      "Authentication & protected routes",
      "Shopping cart & storefront UI",
      "Admin dashboard management",
      "AI-assisted shopping support",
    ],
    technologies: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB"],
    previewType: "ecommerce",
    liveUrl: "https://e-commerce-csec-astu-bootcamp-ntct3vv0z.vercel.app/",
  },
  {
    slug: "gasha-safe-space",
    title: "Gasha Safe Space",
    subtitle: "Accessible Support & Reporting Interface",
    category: "Social Impact Web Platform",
    context: "Collaborative Development",
    status: "Collaborative",
    featured: true,
    shortDescription:
      "Collaborative frontend improvements for a GBV reporting and safe-space platform focused on clarity, usability, and accessible user experiences.",
    fullDescription:
      "Gasha Safe Space is a platform dedicated to gender-based violence (GBV) reporting and providing a supportive digital space. Working collaboratively on the frontend, I focused on interface clarity, empathetic visual pacing, and accessibility considerations so visitors can navigate resources safely and without friction.",
    roleAndContributions: [
      "Collaborated with teammates on frontend interface improvements and layout consistency.",
      "Refined navigation and form ergonomics with a focus on accessibility and low-stress usability.",
      "Improved responsive behavior across mobile and desktop screens without exposing sensitive details.",
    ],
    highlights: [
      "Accessibility-first layout structure",
      "Calm, user-friendly interface design",
      "Collaborative frontend iteration",
      "Responsive cross-device experience",
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Responsive Design"],
    previewType: "gasha",
  },
  {
    slug: "bootcamp-management-system",
    title: "Bootcamp Management System",
    subtitle: "ASTUMSJ Summer Bootcamp — 2nd Place",
    category: "Team Web Application",
    context: "ASTUMSJ Summer Bootcamp",
    status: "Team Project",
    featured: false,
    shortDescription:
      "A collaborative management system built during the ASTUMSJ summer bootcamp to organize participants, sessions, and program tracking—earning second place.",
    fullDescription:
      "Developed by our team during the ASTUMSJ Summer Bootcamp, this system streamlines bootcamp coordination including participant tracking and program workflows. Our team's implementation placed second overall.",
    roleAndContributions: [
      "Collaborated in a team setting to design core user flows and frontend views.",
      "Contributed to structured UI components and team integration under bootcamp timelines.",
    ],
    highlights: [
      "2nd Place — ASTUMSJ Summer Bootcamp",
      "Team-built management workflows",
    ],
    technologies: ["JavaScript", "React", "Node.js", "Team Collaboration"],
    previewType: "bootcamp",
  },
  {
    slug: "blockchain-based-voting-system",
    title: "Blockchain-Based Voting System",
    subtitle: "Tamper-Evident Election Prototype",
    category: "Systems & Web Engineering",
    context: "Academic & Technical Exploration",
    status: "Completed",
    featured: false,
    shortDescription:
      "An exploration into transparent, verifiable digital voting workflows combining web interfaces with decentralized ledger concepts.",
    fullDescription:
      "Built to explore how cryptographic verification and distributed ledger principles can support transparent voting processes with an approachable voter interface.",
    roleAndContributions: [
      "Designed the voting workflow interface and state verification flow.",
      "Structured ledger-oriented validation logic for casting and verifying votes.",
    ],
    highlights: [
      "Verifiable vote state modeling",
      "Clear voter-facing UI flow",
    ],
    technologies: ["JavaScript", "HTML", "CSS", "Blockchain Concepts"],
    previewType: "voting",
  },
  {
    slug: "task-manager-api",
    title: "Task Manager API",
    subtitle: "RESTful Backend Service",
    category: "Backend & API Engineering",
    context: "Backend Development Practice",
    status: "Completed",
    featured: false,
    shortDescription:
      "A structured REST API built with Node.js, Express, and MongoDB for managing tasks, validation, and persistent CRUD operations.",
    fullDescription:
      "A backend-focused project implementing clean route organization, request validation, error handling, and MongoDB persistence for task management workflows.",
    roleAndContributions: [
      "Designed RESTful endpoints for creating, querying, updating, and deleting tasks.",
      "Implemented input validation, status handling, and MongoDB data models.",
    ],
    highlights: [
      "Clean REST route architecture",
      "MongoDB schema & CRUD operations",
    ],
    technologies: ["Node.js", "Express.js", "MongoDB", "JavaScript"],
    previewType: "task-api",
  },
  {
    slug: "kawaii-todo-list",
    title: "Kawaii Todo List",
    subtitle: "Playful Daily Task Organizer",
    category: "Frontend Web App",
    context: "Frontend UI Craft",
    status: "Completed",
    featured: false,
    shortDescription:
      "A cheerful, lightweight task organizer focusing on expressive micro-interactions, clean state updates, and everyday usability.",
    fullDescription:
      "A front-end task management application pairing playful visual styling with fast task creation, completion toggles, and clean responsive layout.",
    roleAndContributions: [
      "Crafted custom visual styling and interactive task state management.",
      "Focused on crisp responsiveness and approachable everyday interaction.",
    ],
    highlights: [
      "Custom visual identity",
      "Fast client-side task state",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    previewType: "kawaii",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const secondaryProjects = projects.filter((p) => !p.featured);
