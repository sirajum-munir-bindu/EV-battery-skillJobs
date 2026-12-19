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
  shortName: "SkillJobs–Daffodil EV R&D",
  title:
    "SkillJobs–Daffodil Mobility Intelligence & EV R&D Centre | EV Innovation & Training in Bangladesh",
  description:
    "Bangladesh's mobility intelligence and EV R&D initiative uniting automotive research, battery technology, charging infrastructure, engineering innovation, and industry-driven EV training courses.",
  tagline: "Research. Engineer. Analyse. Innovate. Commercialise.",
  email: "EV-battery@skill.jobs",
  locale: "en_US",
  themeColor: "#0D1117",
  keywords: [
    "SkillJobs",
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
