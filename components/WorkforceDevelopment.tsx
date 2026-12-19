"use client";

import React from "react";
import { WORKFORCE_PATHWAYS } from "@/data/content";
import CoursesSection from "@/components/CoursesSection";
import { GraduationCap, Briefcase, Award, CheckCircle } from "lucide-react";

export default function WorkforceDevelopment() {
  return (
    <section id="workforce" className="py-24 relative overflow-hidden bg-midnight border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slateDark border border-white/10 text-ecoGreen text-xs font-mono uppercase tracking-wider mb-4">
            SECTION 08 — SKILLJOBS: INDUSTRY & WORKFORCE DEVELOPMENT
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-heading leading-tight mb-4">
            Connecting Innovation with Industry and Talent.
          </h2>
          <p className="text-base sm:text-lg text-softGrey font-editorial">
            SkillJobs architects accredited vocational training, corporate apprenticeships, and employment certification pipelines to fulfill South Asia&apos;s surging EV engineering and technical talent requirements.
          </p>
        </div>

        {/* 9 Career Pathways Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {WORKFORCE_PATHWAYS.map((p, index) => (
            <div
              key={p.id}
              className="glass-panel rounded-2xl p-7 flex flex-col justify-between hover:border-ecoGreen/40 transition-all duration-300 group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-slateDark border border-white/10 text-ecoGreen">
                    {p.category}
                  </span>
                  <span className="text-xs font-mono text-softGrey/50">
                    Track 0{index + 1}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white uppercase font-heading mb-3 group-hover:text-ecoGreen transition-colors">
                  {p.title}
                </h3>

                <p className="text-xs text-softGrey leading-relaxed mb-6">
                  {p.focus}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-softGrey/70 mb-1">
                  Target Employment Scope
                </div>
                <div className="text-xs text-white/90 font-medium">
                  {p.roleScope}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Courses & Training Programs (with Add Course Option) */}
        <CoursesSection />

        {/* Career Ecosystem & Certification Pillars Banner */}
        <div className="glass-panel rounded-2xl p-8 sm:p-10 border border-white/10 bg-gradient-to-r from-slateDark/80 via-slateDark/50 to-slateDark/80">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center sm:text-left">
            <div className="flex flex-col items-center sm:items-start">
              <div className="w-10 h-10 rounded-xl bg-ecoGreen/10 border border-ecoGreen/30 flex items-center justify-center mb-3">
                <GraduationCap className="w-5 h-5 text-ecoGreen" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase font-heading mb-1">
                Professional Training
              </h4>
              <p className="text-xs text-softGrey">
                Rigorous classroom & high-voltage lab curriculum designed by mechatronics faculty.
              </p>
            </div>

            <div className="flex flex-col items-center sm:items-start">
              <div className="w-10 h-10 rounded-xl bg-neonGreen/10 border border-neonGreen/30 flex items-center justify-center mb-3">
                <Award className="w-5 h-5 text-neonGreen" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase font-heading mb-1">
                Accredited Certification
              </h4>
              <p className="text-xs text-softGrey">
                Nationally recognized credentials aligned with automotive safety standards.
              </p>
            </div>

            <div className="flex flex-col items-center sm:items-start">
              <div className="w-10 h-10 rounded-xl bg-brightGreen/10 border border-brightGreen/30 flex items-center justify-center mb-3">
                <Briefcase className="w-5 h-5 text-brightGreen" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase font-heading mb-1">
                Industrial Placement
              </h4>
              <p className="text-xs text-softGrey">
                Direct employment matching with leading automotive OEMs and dealership groups.
              </p>
            </div>

            <div className="flex flex-col items-center sm:items-start">
              <div className="w-10 h-10 rounded-xl bg-ecoGreen/10 border border-ecoGreen/30 flex items-center justify-center mb-3">
                <CheckCircle className="w-5 h-5 text-ecoGreen" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase font-heading mb-1">
                Internship Pipeline
              </h4>
              <p className="text-xs text-softGrey">
                Continuous apprenticeships for engineering students inside Daffodil Mechatronics Lab.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
