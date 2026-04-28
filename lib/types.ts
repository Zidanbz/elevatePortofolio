export type SheetName =
  | "Profile"
  | "Projects"
  | "Experiences"
  | "Achievements"
  | "Skills"
  | "Certifications";

export type Profile = {
  name: string;
  title: string;
  description: string;
  email: string;
  linkedin: string;
  whatsapp: string;
  instagram: string;
  photo_url: string;
  hero_image_url?: string;
  cv_link?: string;
  hero_badge?: string;
};

export type Project = {
  title: string;
  description: string;
  tech_stack: string[];
  highlights: string[];
  image_url: string;
  demo_link?: string;
  github_link?: string;
};

export type Experience = {
  title: string;
  role: string;
  description: string[];
  image_url: string;
  country_flag?: string;
};

export type AchievementCategory = "conference" | "competition";

export type Achievement = {
  category: AchievementCategory;
  title: string;
  description: string;
  country_flag?: string;
};

export type Skill = {
  logo_url: string;
  name: string;
};

export type Certification = {
  title: string;
  issuer: string;
  image_url: string;
  credential_link?: string;
};

export type PortfolioData = {
  profile: Profile;
  projects: Project[];
  experiences: Experience[];
  achievements: Achievement[];
  skills: Skill[];
  certifications: Certification[];
};

