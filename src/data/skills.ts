import { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core languages used across web applications, backend services, and algorithmic problem solving.",
    items: ["JavaScript", "TypeScript", "Python", "C++"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Building responsive, accessible interfaces with modern component architecture.",
    items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Designing structured server routes, middleware, and RESTful APIs.",
    items: ["Node.js", "Express.js"],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Modeling application data and managing persistent storage.",
    items: ["MongoDB"],
  },
  {
    id: "tools",
    title: "Development Tools",
    description: "Daily workflow tools for version control, code review, and local development.",
    items: ["Git", "GitHub", "VS Code"],
  },
  {
    id: "competencies",
    title: "Core Competencies",
    description: "Engineering fundamentals applied across coursework, internships, and team builds.",
    items: [
      "Data Structures & Algorithms",
      "Problem Solving",
      "Responsive Web Design",
      "API Development",
      "Team Collaboration",
    ],
  },
];
