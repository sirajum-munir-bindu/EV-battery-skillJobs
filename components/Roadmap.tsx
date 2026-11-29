"use client";

import React from "react";
import { ROADMAP_PHASES } from "@/data/content";
import { Calendar, CheckCircle2, Flag } from "lucide-react";

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-24 relative overflow-hidden bg-midnight border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slateDark border border-white/10 text-ecoGreen text-xs font-mono uppercase tracking-wider mb-4">
            SECTION 10 — IMPLEMENTATION ROADMAP
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-heading leading-tight mb-4">
            Our Journey Towards Intelligent Mobility.
          </h2>
          <p className="text-base sm:text-lg text-softGrey font-editorial">
            A structured, 24-month multi-phase implementation roadmap designed for technical rigor, academic excellence and self-sustaining industrial commercialization.
          </p>
        </div>

        {/* 4 Phases Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {ROADMAP_PHASES.map((p) => (
            <div
              key={p.phase}
              className="glass-panel rounded-2xl p-7 flex flex-col justify-between hover:border-ecoGreen/50 transition-all duration-300 relative group"
            >
              <div>
                {/* Timeline Header Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-ecoGreen/10 text-ecoGreen border border-ecoGreen/20 font-semibold">
                    {p.phase}
                  </span>
                  <span className="text-xs font-mono text-softGrey flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-softGrey" />
                    {p.timeline}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white uppercase font-heading mb-3 group-hover:text-ecoGreen transition-colors">
                  {p.title}
                </h3>

                <p className="text-xs text-softGrey leading-relaxed mb-6">
                  {p.description}
                </p>
              </div>

              <div className="pt-6 border-t border-white/10">
                <div className="text-[11px] font-mono uppercase tracking-wider text-softGrey/70 mb-3 flex items-center gap-1.5">
                  <Flag className="w-3 h-3 text-ecoGreen" />
                  Key Milestones
                </div>
                <ul className="space-y-2.5">
                  {p.milestones.map((m, i) => (
                    <li key={i} className="text-xs text-softGrey/90 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-ecoGreen shrink-0 mt-0.5" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
