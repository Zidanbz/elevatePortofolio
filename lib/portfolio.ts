import { fetchSheetData, readValue, splitList } from "@/lib/fetchSheet";
import { existsSync } from "node:fs";
import path from "node:path";
import type {
  Achievement,
  AchievementCategory,
  Certification,
  Experience,
  PortfolioData,
  Profile,
  Project,
  Skill
} from "@/lib/types";

const DEFAULT_PROFILE: Profile = {
  name: "",
  title: "",
  description: "",
  email: "",
  linkedin: "",
  whatsapp: "",
  instagram: "",
  photo_url: "/assets/profile/about-card.png",
  hero_image_url: "/assets/profile/hero-bg.png",
  cv_link: "",
  hero_badge: ""
};

const assetsDirectory = path.join(process.cwd(), "public", "assets");
const sheetAssetFolder = {
  Profile: "profile",
  Projects: "projects",
  Experiences: "experiences",
  Skills: "skills",
  Certifications: "certifications"
} as const;

type AssetSheet = keyof typeof sheetAssetFolder;

function resolveAssetFromSheet(
  sheet: AssetSheet,
  value: string,
  fallback = ""
) {
  let normalized = value.trim();

  if (!normalized) {
    return fallback;
  }

  if (normalized.startsWith("http://") || normalized.startsWith("https://")) {
    try {
      const assetName = path.basename(new URL(normalized).pathname);
      normalized = assetName;
    } catch {
      return fallback;
    }
  }

  const withoutLeadingSlash = normalized.replace(/^\/+/, "");
  const filename = path.basename(
    withoutLeadingSlash.startsWith("assets/")
      ? withoutLeadingSlash.slice("assets/".length)
      : withoutLeadingSlash
  );

  if (!filename || filename.includes("..")) {
    return fallback;
  }

  const folder = sheetAssetFolder[sheet];
  const relativePath = `${folder}/${filename}`;
  const filePath = path.join(assetsDirectory, relativePath);

  if (!existsSync(filePath)) {
    return fallback;
  }

  return `/assets/${relativePath}`;
}

function hasContent(values: string[]) {
  return values.some((value) => value.trim().length > 0);
}

function normalizeAchievementCategory(value: string): AchievementCategory {
  const normalized = value.trim().toLowerCase();
  return normalized === "competition" ? "competition" : "conference";
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const [
    profileRows,
    projects,
    experiences,
    achievements,
    skills,
    certifications
  ] = await Promise.all([
    fetchSheetData<Profile>("Profile", [], (row) => ({
      name: readValue(row, "name"),
      title: readValue(row, "title"),
      description: readValue(row, "description"),
      email: readValue(row, "email"),
      linkedin: readValue(row, "linkedin"),
      whatsapp: readValue(row, "whatsapp"),
      instagram: readValue(row, "instagram"),
      photo_url: resolveAssetFromSheet(
        "Profile",
        readValue(row, "photo_file", "photo_url"),
        DEFAULT_PROFILE.photo_url
      ),
      hero_image_url: resolveAssetFromSheet(
        "Profile",
        readValue(
          row,
          "hero_image_file",
          "hero_image_url",
          "background_image_file",
          "background_image_url"
        ),
        DEFAULT_PROFILE.hero_image_url
      ),
      cv_link: readValue(row, "cv_link"),
      hero_badge: readValue(row, "hero_badge")
    })),
    fetchSheetData<Project>("Projects", [], (row) => ({
      title: readValue(row, "title"),
      description: readValue(row, "description"),
      tech_stack: splitList(readValue(row, "tech_stack")),
      highlights: splitList(readValue(row, "highlights")),
      image_url: resolveAssetFromSheet(
        "Projects",
        readValue(row, "image_file", "image_url")
      ),
      demo_link: readValue(row, "demo_link"),
      github_link: readValue(row, "github_link")
    })),
    fetchSheetData<Experience>("Experiences", [], (row) => ({
      title: readValue(row, "title"),
      role: readValue(row, "role"),
      description: splitList(readValue(row, "description")),
      image_url: resolveAssetFromSheet(
        "Experiences",
        readValue(row, "image_file", "image_url")
      ),
      country_flag: readValue(row, "country_flag")
    })),
    fetchSheetData<Achievement>("Achievements", [], (row) => ({
      category: normalizeAchievementCategory(readValue(row, "category")),
      title: readValue(row, "title"),
      description: readValue(row, "description"),
      country_flag: readValue(row, "country_flag")
    })),
    fetchSheetData<Skill>("Skills", [], (row) => ({
      name: readValue(row, "name"),
      logo_url: resolveAssetFromSheet(
        "Skills",
        readValue(row, "logo_file", "logo_url")
      )
    })),
    fetchSheetData<Certification>("Certifications", [], (row) => ({
      title: readValue(row, "title"),
      issuer: readValue(row, "issuer"),
      image_url: resolveAssetFromSheet(
        "Certifications",
        readValue(row, "image_file", "image_url")
      ),
      credential_link: readValue(row, "credential_link", "demo_link")
    }))
  ]);

  const profile = profileRows[0] ? { ...DEFAULT_PROFILE, ...profileRows[0] } : DEFAULT_PROFILE;

  const safeProjects = projects.filter((item) =>
    hasContent([item.title, item.description, item.image_url])
  );

  const safeExperiences = experiences.filter((item) =>
    hasContent([item.title, item.role, item.image_url])
  );

  const safeAchievements = achievements.filter((item) =>
    hasContent([item.title, item.description])
  );

  const safeSkills = skills.filter((item) => hasContent([item.name, item.logo_url]));

  const safeCertifications = certifications.filter((item) =>
    hasContent([item.title, item.issuer, item.image_url])
  );

  return {
    profile,
    projects: safeProjects,
    experiences: safeExperiences,
    achievements: safeAchievements,
    skills: safeSkills,
    certifications: safeCertifications
  };
}
