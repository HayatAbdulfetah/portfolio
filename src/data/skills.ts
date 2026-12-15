import { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    description:
      "Core programming languages used across web applications, backend services, and algorithmic problem solving.",
    items: ["TypeScript", "JavaScript", "Python", "Java", "C++"],
  },
  {
    id: "frontend",
    title: "Frontend",
    description:
      "Component architecture, state management, schema-validated forms, and accessible responsive styling.",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "shadcn/ui",
      "Redux Toolkit",
      "React Hook Form",
      "Zod",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    description:
      "Designing RESTful endpoints, role-based access control, JWT authentication, and server-side workflows.",
    items: [
      "Node.js",
      "Express.js",
      "REST API Design",
      "JWT Authentication",
      "Java Servlets & JDBC",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description:
      "Schema modeling, query optimization, and cloud-hosted document persistence.",
    items: ["MongoDB", "MongoDB Atlas", "Mongoose"],
  },
  {
    id: "tools",
    title: "Tools & DevOps",
    description:
      "Daily workflow tools for version control, containerization, API testing, and local development.",
    items: ["Git", "GitHub", "Docker", "Postman", "VS Code"],
  },
];
