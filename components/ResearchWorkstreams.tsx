"use client";

import React, { useState } from "react";
import { WORKSTREAMS, WorkstreamItem } from "@/data/workstreams";
import { 
  Zap, 
  BatteryCharging, 
  Flame, 
  TrendingUp, 
  ShieldAlert, 
  Navigation, 
  SunMedium, 
  Store, 
  Compass, 
  Globe,
  ArrowRight,
  X,
  CheckCircle,
  FileText
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Zap,
  BatteryCharging,
  Flame,
  TrendingUp,
  ShieldAlert,
  Navigation,
  SunMedium,
  Store,
  Compass,
  Globe,
};

export default function ResearchWorkstreams() {
  const [selectedStream, setSelectedStream] = useState<WorkstreamItem | null>(null);

  return (
    <section id="research-areas" className="py-24 relative overflow-hidden bg-[#0D1117] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slateDark border border-white/10 text-ecoGreen text-xs font-mono uppercase tracking-wider mb-4">
            SECTION 05 — CORE RESEARCH & INTELLIGENCE
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-heading leading-tight mb-4">
            10 Research & Intelligence Workstreams.
          </h2>
          <p className="text-base sm:text-lg text-softGrey font-editorial">
            Exploring the technologies, markets and business opportunities shaping the future of mobility.
          </p>
        </div>

        {/* 10 Workstream Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WORKSTREAMS.map((item) => {
            const IconComponent = iconMap[item.iconName] || Zap;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedStream(item)}
                className="glass-panel rounded-2xl p-7 flex flex-col justify-between hover:border-ecoGreen/50 transition-all duration-300 group cursor-pointer hover:-translate-y-1 relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl font-mono font-bold text-white/30 group-hover:text-ecoGreen transition-colors">
                      {item.number}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-slateDark border border-white/10 text-softGrey group-hover:border-ecoGreen/30 group-hover:text-white transition-colors">
                      {item.badge}
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-slateDark/80 border border-white/10 flex items-center justify-center mb-5 group-hover:scale-105 group-hover:border-ecoGreen/40 transition-all">
                    <IconComponent className="w-6 h-6 text-ecoGreen" />
                  </div>

                  <h3 className="text-lg font-bold text-white uppercase tracking-wide mb-3 font-heading line-clamp-2 group-hover:text-ecoGreen transition-colors">
                    {item.name}
                  </h3>

                  <p className="text-xs text-softGrey leading-relaxed mb-6">
                    {item.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-softGrey group-hover:text-white transition-colors">
                  <span className="uppercase tracking-wider font-mono text-[11px]">Explore Details</span>
                  <ArrowRight className="w-4 h-4 text-ecoGreen group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal / Detail View */}
      {selectedStream && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedStream(null)}
        >
          <div
            className="bg-[#121820] border border-white/20 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-6 border-b border-white/10 mb-6">
              <div className="flex items-center gap-4">
                <span className="text-3xl font-mono font-bold text-ecoGreen">
                  {selectedStream.number}
                </span>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-softGrey px-2 py-0.5 rounded bg-slateDark border border-white/10 inline-block mb-1">
                    {selectedStream.badge}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white uppercase font-heading leading-tight">
                    {selectedStream.name}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setSelectedStream(null)}
                className="p-2 rounded-lg bg-slateDark text-softGrey hover:text-white hover:bg-slateDark/80 border border-white/10"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="space-y-6">
              {/* Overview */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-ecoGreen mb-2">
                  Workstream Overview
                </h4>
                <p className="text-sm text-softGrey leading-relaxed bg-slateDark/50 p-4 rounded-xl border border-white/5">
                  {selectedStream.overview}
                </p>
              </div>

              {/* Research Objectives */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-neonGreen mb-2">
                  Research Objectives
                </h4>
                <ul className="space-y-2">
                  {selectedStream.objectives.map((obj, i) => (
                    <li key={i} className="text-xs text-softGrey flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-ecoGreen shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Activities */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-brightGreen mb-2">
                  Key Research Activities
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedStream.keyActivities.map((act, i) => (
                    <li key={i} className="text-xs text-softGrey bg-slateDark/40 p-3 rounded-lg border border-white/5 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-ecoGreen mt-1.5 shrink-0" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Proposed Outputs */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-neonGreen mb-2">
                  Proposed Outputs
                </h4>
                <div className="space-y-2">
                  {selectedStream.proposedOutputs.map((out, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-slateDark/60 border border-ecoGreen/20 text-xs text-white">
                      <FileText className="w-4 h-4 text-ecoGreen shrink-0" />
                      <span>{out}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setSelectedStream(null)}
                className="px-6 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-slateDark hover:bg-slateDark/80 text-white border border-white/10"
              >
                Close Workstream View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
