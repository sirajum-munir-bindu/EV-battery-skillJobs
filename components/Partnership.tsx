"use client";

import React from "react";
import { Globe2, FileSpreadsheet, LineChart, BookOpen, Shuffle, Compass, ArrowRight } from "lucide-react";

export default function Partnership() {
  const areas = [
    { title: "Automotive Research Methodologies", desc: "Access to proven scientific frameworks for powertrain forecasting & vehicle testing.", icon: Compass },
    { title: "Market Intelligence & Forecasting Training", desc: "Executive capacity-building modules for local analysts and research fellows.", icon: LineChart },
    { title: "Licensed Automotive Research Datasets", desc: "Cross-border automotive registrations and global critical mineral supply telemetry.", icon: FileSpreadsheet },
    { title: "Joint Bangladesh EV Market Research", desc: "Co-authored annual market whitepapers and consumer adoption surveys.", icon: BookOpen },
    { title: "International Knowledge Exchange", desc: "Faculty visiting fellowships, student researcher internships & academic summits.", icon: Shuffle },
    { title: "Technical Advisory & Research Collaboration", desc: "Peer review of laboratory prototyping, battery safety standards and grid integration.", icon: Globe2 },
  ];

  return (
    <section id="partnership" className="py-24 relative overflow-hidden bg-midnight border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slateDark border border-white/10 text-cyanAccent text-xs font-mono uppercase tracking-wider mb-4">
            SECTION 12 — GLOBAL COLLABORATION
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-heading leading-tight mb-4">
            Connecting Bangladesh with Global Mobility Intelligence.
          </h2>
          <p className="text-base sm:text-lg text-softGrey font-editorial">
            We welcome collaborative engagement with international research organizations, automotive manufacturers, technology providers and industry stakeholders to accelerate knowledge transfer.
          </p>
        </div>

        {/* 6 Collaborative Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {areas.map((area, index) => {
            const Icon = area.icon;
            return (
              <div
                key={index}
                className="glass-panel rounded-2xl p-7 flex flex-col justify-between hover:border-cyanAccent/40 transition-all duration-300 group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slateDark border border-white/10 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6 text-cyanAccent" />
                  </div>
                  <h3 className="text-base font-bold text-white uppercase font-heading mb-2">
                    {area.title}
                  </h3>
                  <p className="text-xs text-softGrey leading-relaxed">
                    {area.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Partnership Action Callout */}
        <div className="glass-panel rounded-2xl p-8 sm:p-12 border border-white/10 text-center max-w-4xl mx-auto flex flex-col items-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-white uppercase font-heading mb-4">
            Explore Partnership Opportunities
          </h3>
          <p className="text-sm text-softGrey max-w-2xl mx-auto mb-8 leading-relaxed font-editorial">
            We welcome discussions with international research organizations, automotive manufacturers, technology providers and industry stakeholders.
          </p>
          <a
            href="mailto:EV-battery@skill.jobs?subject=Partnership%20Discussion%20-%20SkillJobs%20Daffodil%20EV%20Centre"
            className="px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-evBlue to-cyanAccent text-[#07111F] hover:brightness-110 transition-all shadow-lg shadow-cyanAccent/20 inline-flex items-center gap-2 group"
          >
            <span>Initiate Collaboration Dialogue</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <span className="text-[11px] font-mono text-softGrey/60 mt-4">
            Proposed institutional discussions subject to bilateral review and governance compliance.
          </span>
        </div>
      </div>
    </section>
  );
}
