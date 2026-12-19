const FALLBACK_SITE_URL = "http://localhost:3000";

function normalizeOrigin(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    return null;
  }
}

export function getSiteUrl(): string {
  return (
    normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL) ??
    normalizeOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
    normalizeOrigin(process.env.VERCEL_URL) ??
    FALLBACK_SITE_URL
  );
}

export const SITE_CONFIG = {
  name: "SkillJobs–Daffodil Mobility Intelligence & EV R&D Centre",
  shortName: "EV Battery SkillJobs",
  alternateNames: [
    "EV Battery SkillJobs",
    "EV Battery Skill Jobs",
    "SkillJobs EV Battery",
    "Skill Jobs EV Battery",
    "SkillJobs–Daffodil EV R&D Centre",
  ],
  title:
    "EV Battery SkillJobs | SkillJobs–Daffodil Mobility Intelligence & EV R&D Centre",
  description:
    "EV Battery SkillJobs (Skill Jobs) — SkillJobs–Daffodil Mobility Intelligence & EV R&D Centre in Bangladesh for EV battery research, diagnostics, charging infrastructure, and certified EV training courses.",
  tagline: "Research. Engineer. Analyse. Innovate. Commercialise.",
  email: "EV-battery@skill.jobs",
  locale: "en_US",
  themeColor: "#0D1117",
  keywords: [
    "EV Battery SkillJobs",
    "EV Battery Skill Jobs",
    "ev battery skill jobs",
    "SkillJobs EV Battery",
    "Skill Jobs EV Battery",
    "SkillJobs",
    "EV-battery@skill.jobs",
    "Daffodil International University",
    "Daffodil Mechatronics Lab",
    "EV R&D Centre Bangladesh",
    "Electric Vehicle Bangladesh",
    "EV Battery Research",
    "Battery Management Systems",
    "EV Charging Infrastructure",
    "EV Training Courses Bangladesh",
    "Automobile Maintenance Engineer Course",
    "Mobility Intelligence",
    "EV Powertrain Engineering",
    "EV Workforce Development",
    "Global Mobility",
    "EV-SURE",
    "MobilityInsight",
    "Mobility and Energy Future",
  ],
} as const;
