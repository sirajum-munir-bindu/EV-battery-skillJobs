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

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-white relative selection:bg-cyanAccent selection:text-background">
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
