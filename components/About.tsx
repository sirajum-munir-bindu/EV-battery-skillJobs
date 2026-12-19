"use client";

import React from "react";
import { Globe2, Cpu, GraduationCap, CheckCircle2 } from "lucide-react";

export default function About() {
  const pillars = [
    {
      number: "01",
      title: "Global Intelligence",
      icon: Globe2,
      accent: "text-ecoGreen",
      borderColor: "hover:border-ecoGreen/40",
      description:
        "Automotive market research, industry forecasting, EV adoption analysis and international mobility insights.",
      details: [
        "Macro automotive demand tracking & policy impact",
        "BEV, PHEV, HEV & FCEV powertrain transition models",
        "Spatial charging infrastructure demand analysis"
      ]
    },
    {
      number: "02",
      title: "Engineering Innovation",
      icon: Cpu,
      accent: "text-neonGreen",
      borderColor: "hover:border-neonGreen/40",
      description:
        "EV battery research, charging technology, powertrain engineering, intelligent mobility and prototype development.",
      details: [
        "Battery diagnostics, thermal safety & lifecycle testing",
        "Smart bidirectional DC fast charging & solar canopy integration",
        "Automotive mechatronics & retrofit validation"
      ]
    },
    {
      number: "03",
      title: "Industry & Workforce Development",
      icon: GraduationCap,
      accent: "text-ecoGreen",
      borderColor: "hover:border-ecoGreen/40",
      description:
        "Professional training, industry partnerships, research commercialization, internships and employment pathways.",
      details: [
        "9 specialized certified electric vehicle technical tracks",
        "Dealership high-voltage workshop transformations",
        "Industry-sponsored R&D and student apprenticeship pipelines"
      ]
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#0D1117] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slateDark border border-white/10 text-ecoGreen text-xs font-mono uppercase tracking-wider mb-4">
            SECTION 03 — ABOUT THE INITIATIVE
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-heading leading-tight mb-6">
            Building Bangladesh&apos;s Mobility Intelligence Ecosystem.
          </h2>
          <p className="text-base sm:text-lg text-softGrey leading-relaxed font-editorial">
            EV Battery SkillJobs — the SkillJobs–Daffodil Mobility Intelligence &amp; EV R&amp;D Centre — aims to connect global automotive knowledge with local engineering capabilities, EV battery research, industrial requirements, and emerging electric mobility opportunities.
          </p>
        </div>

        {/* Three Strategic Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.number}
                className={`glass-panel rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between ${pillar.borderColor} group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-3xl font-mono font-bold text-white/30 group-hover:text-white transition-colors">
                      {pillar.number}
                    </span>
                    <div className="p-3 rounded-xl bg-slateDark/80 border border-white/10 group-hover:scale-110 transition-transform">
                      <Icon className={`w-6 h-6 ${pillar.accent}`} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-3 font-heading">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-softGrey leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/5">
                  <div className="text-xs uppercase tracking-wider text-softGrey/70 font-mono mb-3">
                    Strategic Scope
                  </div>
                  <ul className="space-y-2.5">
                    {pillar.details.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-softGrey/90">
                        <CheckCircle2 className="w-3.5 h-3.5 text-ecoGreen mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
