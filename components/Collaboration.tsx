"use client";

import React from "react";
import { Handshake, Building2, Wrench, Globe2, AlertCircle } from "lucide-react";

export default function Collaboration() {
  const partners = [
    {
      name: "SkillJobs–Daffodil",
      role: "Industry Intelligence, Talent Development & Commercialization",
      icon: Building2,
      accent: "from-cyanAccent/20 to-transparent",
      badgeColor: "text-cyanAccent border-cyanAccent/30",
      description: "Driving workforce empowerment, accredited career pathways, industry advisory relationships, and commercial monetization of mobility research.",
      bullets: [
        "Executive & professional training programs",
        "Automotive dealer network consulting",
        "Enterprise intelligence subscriptions"
      ]
    },
    {
      name: "Daffodil Mechatronics Lab",
      role: "Engineering Research, Technical Innovation & Prototype Development",
      icon: Wrench,
      accent: "from-evBlue/20 to-transparent",
      badgeColor: "text-evBlue border-evBlue/30",
      description: "Executing physical laboratory experimentation, battery testing, power inverter validation, and mechatronic vehicle prototypes.",
      bullets: [
        "Battery diagnostics & BMS characterization",
        "DC fast charging controller development",
        "Hardware-in-the-loop vehicle simulations"
      ]
    },
    {
      name: "Global Mobility",
      role: "Global Automotive Intelligence, Research Methodology & Strategic Insights",
      icon: Globe2,
      accent: "from-purple-500/20 to-transparent",
      badgeColor: "text-purple-400 border-purple-400/30",
      isProposed: true,
      description: "Connecting international automotive intelligence methodologies, licensed data benchmarks, and cross-border research synthesis.",
      bullets: [
        "Global automotive forecasting models",
        "Propulsion benchmark datasets",
        "International academic knowledge exchange"
      ]
    }
  ];

  return (
    <section id="collaboration" className="py-24 relative overflow-hidden bg-midnight border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slateDark border border-white/10 text-cyanAccent text-xs font-mono uppercase tracking-wider mb-4">
            SECTION 04 — STRATEGIC COLLABORATION
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-heading leading-tight mb-4">
            Tripartite Institutional Synergy.
          </h2>
          <p className="text-base text-softGrey font-editorial">
            Harmonizing talent development, cutting-edge university mechatronics laboratories, and international automotive intelligence methodologies.
          </p>
        </div>

        {/* 3 Collaboration Cards with connecting aesthetics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {partners.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <div
                key={partner.name}
                className="glass-panel rounded-2xl p-8 relative flex flex-col justify-between hover:border-white/20 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-slateDark border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    {partner.isProposed ? (
                      <span className="text-[10px] uppercase font-mono tracking-wider px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30 font-semibold">
                        Proposed Partner
                      </span>
                    ) : (
                      <span className="text-[10px] uppercase font-mono tracking-wider px-2.5 py-1 rounded-full bg-cyanAccent/10 text-cyanAccent border border-cyanAccent/30 font-semibold">
                        Founding Partner
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-2 font-heading">
                    {partner.name}
                  </h3>
                  <div className="text-xs text-cyanAccent font-mono mb-4 leading-snug">
                    {partner.role}
                  </div>
                  <p className="text-xs text-softGrey leading-relaxed mb-6">
                    {partner.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/5">
                  <div className="text-[11px] uppercase tracking-wider text-softGrey/60 font-mono mb-3">
                    Core Mandate
                  </div>
                  <ul className="space-y-2">
                    {partner.bullets.map((b, i) => (
                      <li key={i} className="text-xs text-softGrey/90 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyanAccent/60"></span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mandatory Transparency Disclaimer Box */}
        <div className="mt-12 p-5 rounded-xl bg-slateDark/60 border border-purple-500/30 flex items-start gap-3.5 max-w-4xl mx-auto">
          <AlertCircle className="w-5 h-5 text-purple-400 mt-0.5 shrink-0" />
          <p className="text-xs text-softGrey/90 leading-relaxed font-sans">
            <strong className="text-white uppercase font-mono tracking-wider">Institutional Note:</strong> Global Mobility collaboration is proposed and subject to interest, due diligence, licensing conditions and formal bilateral agreement. Nothing on this institutional portal should be construed as an executed or binding international agreement.
          </p>
        </div>
      </div>
    </section>
  );
}
