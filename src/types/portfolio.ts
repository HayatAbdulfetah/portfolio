export type ProjectPreviewType =
  | "afya"
  | "pennywise"
  | "ecommerce"
  | "gasha"
  | "bootcamp"
  | "voting"
  | "task-api"
  | "kawaii";

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  context: string;
  status: "Completed" | "In Development" | "Team Project" | "Collaborative";
  featured: boolean;
  shortDescription: string;
  fullDescription: string;
  roleAndContributions: string[];
  highlights: string[];
  technologies: string[];
  previewType: ProjectPreviewType;
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: string;
  timeframe: string;
  summary: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  category: string;
  description: string;
  certificateAsset?: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  headline: string;
  academicStatus: string;
  university: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  portraitPath: string;
  resumePdfPath?: string;
  heroIntro: string;
  aboutParagraphs: string[];
  interests: string[];
}
