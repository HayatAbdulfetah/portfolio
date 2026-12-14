import { ExperienceItem } from "@/types/portfolio";

export const experiences: ExperienceItem[] = [
  {
    id: "a2sv-intern",
    role: "Frontend Developer Intern",
    organization: "A2SV (Africa to Silicon Valley)",
    type: "Internship",
    timeframe: "Engineering Internship",
    summary:
      "Contributed to frontend development on the Afya health platform alongside a collaborative software engineering team.",
    highlights: [
      "Built responsive landing and clinical workflow views for the Afya health platform.",
      "Implemented interfaces supporting patient-owned health data, clinical encounters, and offline-first vitals tracking.",
      "Collaborated with teammates through code reviews, UI iterations, and shared engineering workflows.",
    ],
  },
  {
    id: "cse-club-bootcamp",
    role: "Data Science & Full-Stack Bootcamp Participant",
    organization: "CSE-CLUB (ASTU)",
    type: "Technical Program",
    timeframe: "Bootcamp Training",
    summary:
      "Completed structured technical training covering data structures, algorithms, and full-stack web application development.",
    highlights: [
      "Strengthened foundations in data structures and algorithms through regular problem-solving sessions.",
      "Built and shipped full-stack web projects with React, TypeScript, Node.js, Express.js, and MongoDB.",
    ],
  },
];
