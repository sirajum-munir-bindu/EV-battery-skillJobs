"use client";

import React from "react";
import { LAB_DIVISIONS } from "@/data/content";
import { CheckCircle2, FlaskConical } from "lucide-react";

export default function ResearchLab() {
  return (
    <section id="rd-lab" className="py-24 relative overflow-hidden bg-midnight border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slateDark border border-white/10 text-ecoGreen text-xs font-mono uppercase tracking-wider mb-4">
            SECTION 06 — EV RESEARCH & DEVELOPMENT LAB
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-heading leading-tight mb-4">
            From Research to Real-World Engineering.
          </h2>
          <p className="text-base sm:text-lg text-softGrey font-editorial">
            Advancing Electric Mobility Through Applied Research and Technical Innovation.
          </p>
        </div>

        {/* 5 R&D Divisions */}
        <div className="space-y-8">
          {LAB_DIVISIONS.map((division, index) => {
            const isEven = index % 2 === 1;
            return (
              <div
                key={division.id}
                className="glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-ecoGreen/40 transition-all duration-300 group"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 items-stretch ${isEven ? "lg:flex-row-reverse" : ""}`}>
                  {/* Division Image */}
                  <div className={`lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] overflow-hidden ${isEven ? "lg:order-2" : ""}`}>
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url('${division.image}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121820] via-transparent to-transparent lg:hidden" />
                    <div className="absolute top-4 left-4 z-10">
                      <span className="w-10 h-10 rounded-xl bg-slateDark/90 backdrop-blur-md border border-white/20 flex items-center justify-center font-mono font-bold text-white text-base shadow-lg">
                        {division.letter}
                      </span>
                    </div>
                  </div>

                  {/* Division Details */}
                  <div className={`lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between ${isEven ? "lg:order-1" : ""}`}>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <FlaskConical className="w-4 h-4 text-ecoGreen" />
                        <span className="text-[11px] font-mono uppercase tracking-widest text-ecoGreen">
                          {division.category}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white uppercase font-heading mb-4">
                        {division.title}
                      </h3>
                      <p className="text-sm text-softGrey leading-relaxed mb-8">
                        {division.description}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-white/10">
                      <div className="text-xs font-mono uppercase tracking-wider text-softGrey/80 mb-4">
                        Specialized Engineering Capabilities
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {division.capabilities.map((cap, i) => (
                          <div key={i} className="flex items-center gap-2.5 text-xs text-softGrey bg-slateDark/40 p-2.5 rounded-lg border border-white/5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-ecoGreen shrink-0" />
                            <span className="text-white/90 font-medium">{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
