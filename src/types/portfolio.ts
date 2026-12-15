export type ProjectCategoryFilter =
  | "All"
  | "Full-Stack"
  | "Frontend & UI"
  | "Backend & APIs";

export type ProjectCategory = Exclude<ProjectCategoryFilter, "All">;

export type ProjectPreviewType =
  | "afya"
  | "rbac"
  | "flora"
  | "gasha"
  | "pennywise"
  | "bootcamp"
  | "openpath"
  | "aisyncso"
  | "rest-apis"
  | "voting"
  | "kawaii";

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  context: string;
  status:
    | "Completed"
    | "In Progress"
    | "Team Project"
    | "Collaborative"
    | "Internship";
  featured: boolean;
  shortDescription: string;
  problemAndOverview: string;
  roleAndContributions: string[];
  architectureSummary: string;
  keyFeatures: string[];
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
  school: string;
  location: string;
  availabilityLabel: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  portraitPath: string;
  resumePdfPath?: string;
  heroIntro: string;
  aboutParagraphs: string[];
  interests: string[];
}
