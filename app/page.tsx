import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Collaboration from "@/components/Collaboration";
import ResearchWorkstreams from "@/components/ResearchWorkstreams";
import ResearchLab from "@/components/ResearchLab";
import TeamSection from "@/components/TeamSection";
import WorkforceDevelopment from "@/components/WorkforceDevelopment";
import DigitalPlatform from "@/components/DigitalPlatform";
import Roadmap from "@/components/Roadmap";
import Impact from "@/components/Impact";
import Partnership from "@/components/Partnership";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { readCourses } from "@/lib/courses-store";
import { getSiteUrl, SITE_CONFIG } from "@/lib/site";
import type { Course } from "@/data/courses";

export const revalidate = 60;

function toAbsoluteUrl(url: string | undefined, siteUrl: string): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return `${siteUrl}${trimmed}`;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export default async function Home() {
  const siteUrl = getSiteUrl();
  let courses: Course[] = [];
  try {
    courses = await readCourses();
  } catch {
    courses = [];
  }

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: SITE_CONFIG.name,
      alternateName: [...SITE_CONFIG.alternateNames],
      url: siteUrl,
      email: SITE_CONFIG.email,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.jpg`,
      },
      description: SITE_CONFIG.description,
      areaServed: {
        "@type": "Country",
        name: "Bangladesh",
      },
      knowsAbout: [
        "EV Battery Research",
        "Battery Management Systems (BMS)",
        "Electric Vehicle Training",
        "EV Charging Infrastructure",
        "Mobility Intelligence",
        "EV Powertrain Engineering",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        email: SITE_CONFIG.email,
        contactType: "research and training inquiries",
        availableLanguage: ["English", "Bengali"],
      },
      department: [
        {
          "@type": "Organization",
          name: "Daffodil Mechatronics Lab",
        },
        {
          "@type": "Organization",
          name: "SkillJobs–Daffodil Workforce Development",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: SITE_CONFIG.shortName,
      alternateName: [...SITE_CONFIG.alternateNames, SITE_CONFIG.name],
      description: SITE_CONFIG.description,
      inLanguage: "en",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ];

  if (courses.length > 0) {
    graph.push({
      "@type": "ItemList",
      name: "EV & Automotive Training Courses",
      itemListElement: courses.map((course, index) => {
        const courseUrl = toAbsoluteUrl(course.link, siteUrl);
        const courseImage = toAbsoluteUrl(course.image, siteUrl);
        return {
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Course",
            name: course.name,
            description: course.description,
            ...(courseUrl ? { url: courseUrl } : {}),
            ...(courseImage ? { image: courseImage } : {}),
            provider: {
              "@id": `${siteUrl}/#organization`,
            },
          },
        };
      }),
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <main className="min-h-screen bg-background text-white relative selection:bg-cyanAccent selection:text-background">
      {/* Structured Data (JSON-LD) for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Sticky Navigation */}
      <Navbar />

      {/* Section 02 — Hero */}
      <Hero />

      {/* Section 03 — About the Initiative */}
      <About />

      {/* Section 04 — Strategic Collaboration */}
      <Collaboration />

      {/* Section 05 — Core Research & Intelligence (10 Workstreams + Modal Details) */}
      <ResearchWorkstreams />

      {/* Section 06 — EV Research & Development Lab (5 Divisions) */}
      <ResearchLab />

      {/* Section 07 — Our People / Core Team (3 Editable Profiles + Detailed Overlay) */}
      <TeamSection />

      {/* Section 08 — SkillJobs: Industry & Workforce Development (9 Pathways) */}
      <WorkforceDevelopment />

      {/* Section 09 — Digital Intelligence Platform */}
      <DigitalPlatform />

      {/* Section 10 — Implementation Roadmap (4 Phases) */}
      <Roadmap />

      {/* Section 11 — Expected Impact */}
      <Impact />

      {/* Section 12 — Global Collaboration */}
      <Partnership />

      {/* Section 13 — Contact & Call to Action */}
      <Contact />

      {/* Section 14 — Sophisticated Dark Footer */}
      <Footer />
    </main>
  );
}
