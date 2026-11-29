"use client";

import React from "react";
import { 
  Database, 
  Building2, 
  BatteryCharging, 
  Award, 
  TrendingUp, 
  Briefcase, 
  GraduationCap, 
  Layers,
  AlertCircle 
} from "lucide-react";

export default function Impact() {
  const outcomes = [
    {
      title: "Bangladesh Automotive & EV Intelligence Database",
      desc: "Centralized macro registry tracking sales, imports, powertrain shifts and battery supply metrics across South Asia.",
      icon: Database,
      accent: "text-cyanAccent"
    },
    {
      title: "Dedicated Mobility Intelligence & EV R&D Centre",
      desc: "World-class institutional facility uniting academic researchers, automotive OEMs and technology partners.",
      icon: Building2,
      accent: "text-evBlue"
    },
    {
      title: "Applied Battery and Charging Research",
      desc: "Hands-on cell chemistry characterization, thermal management safety testing and bidirectional grid integration.",
      icon: BatteryCharging,
      accent: "text-electricGreen"
    },
    {
      title: "Industry-Driven Professional Certification",
      desc: "National credentials across 9 career tracks establishing safety and diagnostic competencies for engineers and technicians.",
      icon: Award,
      accent: "text-purple-400"
    },
    {
      title: "Employment and Entrepreneurship Opportunities",
      desc: "Direct talent matching with manufacturing plants, dealership workshops, and charging infrastructure ventures.",
      icon: TrendingUp,
      accent: "text-cyanAccent"
    },
    {
      title: "Corporate Research & Consultancy",
      desc: "Bespoke feasibility studies, total cost of ownership models, and fleet electrification roadmaps for corporations.",
      icon: Briefcase,
      accent: "text-evBlue"
    },
    {
      title: "University–Industry Collaboration",
      desc: "Bridging classroom engineering education with commercial laboratory prototyping and OEM sponsorship programs.",
      icon: GraduationCap,
      accent: "text-electricGreen"
    },
    {
      title: "Sustainable Digital Intelligence Platform",
      desc: "Self-sustaining software portal delivering market reports, technical bulletins, and automated telematics intelligence.",
      icon: Layers,
      accent: "text-purple-400"
    }
  ];

  return (
    <section id="impact" className="py-24 relative overflow-hidden bg-[#07111F] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slateDark border border-white/10 text-cyanAccent text-xs font-mono uppercase tracking-wider mb-4">
            SECTION 11 — EXPECTED IMPACT
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-heading leading-tight mb-4">
            Creating a New Era of Mobility Innovation.
          </h2>
          <p className="text-base sm:text-lg text-softGrey font-editorial">
            Transformative outcomes projected across academic research, workforce empowerment, and industrial competitiveness.
          </p>
        </div>

        {/* 8 Impact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {outcomes.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:border-white/20 transition-all duration-300 group hover:-translate-y-1"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slateDark border border-white/10 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                    <Icon className={`w-6 h-6 ${item.accent}`} />
                  </div>
                  <h3 className="text-base font-bold text-white uppercase font-heading mb-3 line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-softGrey leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Transparency note */}
        <div className="p-4 rounded-xl bg-slateDark/60 border border-white/10 flex items-start gap-3 max-w-4xl mx-auto">
          <AlertCircle className="w-4 h-4 text-cyanAccent mt-0.5 shrink-0" />
          <p className="text-xs text-softGrey leading-relaxed">
            <strong className="text-white font-mono uppercase">Institutional Clarity:</strong> The strategic outcomes listed above represent anticipated institutional targets and programmatic objectives established in the initiative proposal, rather than historical or fully achieved results.
          </p>
        </div>
      </div>
    </section>
  );
}
