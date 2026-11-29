"use client";

import React from "react";
import { 
  Database, 
  BarChart3, 
  BatteryCharging, 
  BookOpen, 
  Newspaper, 
  GraduationCap, 
  Compass, 
  Cpu, 
  AlertCircle,
  ExternalLink 
} from "lucide-react";

export default function DigitalPlatform() {
  const modules = [
    { title: "Automotive Market Intelligence", icon: BarChart3, desc: "Quarterly sales demand, brand shares & macro trends" },
    { title: "EV Technology Database", icon: Cpu, desc: "Comprehensive directory of EV components, motors & battery packs" },
    { title: "Battery Research & Insights", icon: BatteryCharging, desc: "Lab telemetry, degradation rates & chemical safety benchmarks" },
    { title: "EV Charging Infrastructure Intelligence", icon: Compass, desc: "Nationwide geospatial charging network density & feasibility maps" },
    { title: "Market Forecasting & Analytics", icon: Database, desc: "Predictive econometric powertrain models & tariff simulation" },
    { title: "Research Publications", icon: BookOpen, desc: "Peer-reviewed papers, annual whitepapers & policy briefs" },
    { title: "Industry News & Updates", icon: Newspaper, desc: "Curated updates on EV players, OEM investments & regional policies" },
    { title: "Professional Learning & Development", icon: GraduationCap, desc: "Digital modules for 9 certified technician & engineering tracks" },
  ];

  return (
    <section id="platform" className="py-24 relative overflow-hidden bg-[#0D1117] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slateDark border border-white/10 text-ecoGreen text-xs font-mono uppercase tracking-wider mb-4">
            SECTION 09 — DIGITAL INTELLIGENCE PLATFORM
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-heading leading-tight mb-4">
            One Digital Gateway to Mobility Intelligence.
          </h2>
          <p className="text-base sm:text-lg text-softGrey font-editorial">
            The proposed digital platform will act as the central gateway for research, industry intelligence, knowledge distribution and professional development across Bangladesh and the region.
          </p>
        </div>

        {/* Dashboard Concept Mockup & Modular Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Dashboard Terminal Illustration */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 border border-ecoGreen/30 relative overflow-hidden bg-slateDark/40 flex flex-col justify-between">
            <div>
              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-ecoGreen" />
                  <span className="ml-2 text-[11px] font-mono text-softGrey/80">
                    mobility-intelligence-portal.v1.concept
                  </span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-ecoGreen/10 text-ecoGreen border border-ecoGreen/20">
                  Concept Prototype
                </span>
              </div>

              {/* Mockup Metrics Cards */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="p-3 rounded-xl bg-slateDark/90 border border-white/10">
                  <div className="text-[10px] font-mono text-softGrey uppercase">Target Scope</div>
                  <div className="text-lg font-bold text-white font-mono">64 Districts</div>
                  <div className="text-[10px] text-ecoGreen">Infrastructure Atlas</div>
                </div>
                <div className="p-3 rounded-xl bg-slateDark/90 border border-white/10">
                  <div className="text-[10px] font-mono text-softGrey uppercase">Intelligence</div>
                  <div className="text-lg font-bold text-white font-mono">10 Streams</div>
                  <div className="text-[10px] text-neonGreen">Research Modules</div>
                </div>
                <div className="p-3 rounded-xl bg-slateDark/90 border border-white/10">
                  <div className="text-[10px] font-mono text-softGrey uppercase">Talent Pipeline</div>
                  <div className="text-lg font-bold text-white font-mono">09 Tracks</div>
                  <div className="text-[10px] text-brightGreen">Skill Certification</div>
                </div>
              </div>

              {/* Mockup Chart Graphic Area */}
              <div className="p-4 rounded-xl bg-[#0D1117]/90 border border-white/10 mb-6">
                <div className="flex items-center justify-between text-xs text-softGrey font-mono mb-4">
                  <span>POWERTRAIN MIGRATION MODEL (CONCEPTUAL ARCHITECTURE)</span>
                  <span className="text-ecoGreen">2026–2035 FORECAST</span>
                </div>
                {/* Visual conceptual bar indicators */}
                <div className="space-y-3 font-mono text-[11px]">
                  <div>
                    <div className="flex justify-between text-softGrey mb-1">
                      <span>BEV (Battery Electric Vehicles)</span>
                      <span className="text-ecoGreen">Accelerating Phase</span>
                    </div>
                    <div className="w-full bg-slateDark h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-forestGreen via-ecoGreen to-neonGreen h-full w-[65%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-softGrey mb-1">
                      <span>PHEV / HEV Transition</span>
                      <span className="text-brightGreen">Hybrid Bridge</span>
                    </div>
                    <div className="w-full bg-slateDark h-2 rounded-full overflow-hidden">
                      <div className="bg-brightGreen h-full w-[45%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-softGrey mb-1">
                      <span>FCEV (Hydrogen Heavy Transit)</span>
                      <span className="text-neonGreen">Long-term Frontier</span>
                    </div>
                    <div className="w-full bg-slateDark h-2 rounded-full overflow-hidden">
                      <div className="bg-neonGreen h-full w-[25%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-softGrey">
              <span className="font-mono text-[11px]">Architecture: Distributed API + Telematics Ingestion</span>
              <a 
                href="mailto:EV-battery@skill.jobs" 
                className="text-ecoGreen font-semibold hover:underline flex items-center gap-1 font-mono"
              >
                Inquire Access <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 8 Modular Capabilities List */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {modules.map((m, i) => {
              const Icon = m.icon;
              return (
                <div 
                  key={i} 
                  className="glass-panel p-3.5 rounded-xl border border-white/5 hover:border-ecoGreen/30 transition-all flex items-start gap-3"
                >
                  <div className="p-2 rounded-lg bg-slateDark text-ecoGreen shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase font-heading">
                      {m.title}
                    </h4>
                    <p className="text-[11px] text-softGrey leading-snug">
                      {m.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mandatory Transparency Disclaimer */}
        <div className="p-4 rounded-xl bg-slateDark/60 border border-white/10 flex items-start gap-3 max-w-4xl mx-auto">
          <AlertCircle className="w-4 h-4 text-ecoGreen mt-0.5 shrink-0" />
          <p className="text-xs text-softGrey leading-relaxed">
            <strong className="text-white font-mono uppercase">Platform Notice:</strong> The Digital Intelligence Platform is a planned strategic software system. All screenshots and telemetry indicators above represent conceptual interface designs and do not depict operational real-time live data feeds or verified market transactions.
          </p>
        </div>
      </div>
    </section>
  );
}
