export interface ProjectResource {
  label: string;
  href: string;
  icon: string;
}

export interface TechItem {
  name: string;
  icon: string;
  color: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  platform: "Fiverr" | "Upwork" | "Fiverr & Upwork" | "Reliablz Flagship";
  location?: string;
  tagline: string;
  description: string;
  highlights?: string[];
  accent: string;
  dateRange: string;
  duration: string;
  liveUrl?: string;
  liveDomain?: string;
  iconUrl?: string;
  previewImage?: string;
  rating?: string;
  clientQuote?: string;
  resources: ProjectResource[];
  technologies: TechItem[];
}

export interface AchievementCardData {
  category: string;
  metric: string;
  description: string;
  accent: string;
  icon: string;
  backSymbol: string;
  image?: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  dateRange: string;
  duration: string;
  mode: string;
  accent: string;
  intro: string;
  bullets: string[];
  proofLinks: { label: string; href: string }[];
  technologies: TechItem[];
}
