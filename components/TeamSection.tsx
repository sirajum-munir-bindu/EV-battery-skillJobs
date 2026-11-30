"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { TEAM_MEMBERS, TeamMember } from "@/data/team";
import { 
  ArrowUpRight, 
  X, 
  Mail, 
  Linkedin, 
  Building2, 
  Phone, 
  MapPin, 
  GraduationCap, 
  FileText,
  Download,
  Award
} from "lucide-react";

export default function TeamSection() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  // Lock background scroll when CV modal is open
  useEffect(() => {
    if (selectedMember) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedMember]);

  return (
    <section id="our-people" className="py-20 sm:py-24 relative overflow-hidden bg-[#0D1117] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slateDark border border-white/10 text-ecoGreen text-xs font-mono uppercase tracking-wider mb-4">
            SECTION 07 — OUR PEOPLE / CORE TEAM
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-heading leading-tight mb-4">
            The People Behind the Vision.
          </h2>
          <p className="text-base sm:text-lg text-softGrey font-editorial">
            Leadership, expertise and collaboration driving the future of intelligent mobility.
          </p>
        </div>

        {/* Executive Profile Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {TEAM_MEMBERS.map((person) => {
            return (
              <div
                key={person.id}
                className="glass-panel rounded-3xl overflow-hidden border border-white/10 hover:border-ecoGreen/50 transition-all duration-300 group shadow-2xl flex flex-col sm:flex-row items-stretch"
              >
                {/* Large Portrait Image */}
                <div className="relative sm:w-5/12 aspect-[4/5] sm:aspect-auto min-h-[280px] sm:min-h-[320px] overflow-hidden bg-slateDark shrink-0">
                  <Image
                    src={person.portrait}
                    alt={person.name}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121820] via-transparent to-transparent sm:hidden" />

                  {/* Organization tag on image */}
                  <div className="absolute top-4 left-4 z-10 max-w-[calc(100%-2rem)]">
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1.5 rounded-md bg-[#0D1117]/90 backdrop-blur-md border border-white/15 text-white flex items-center gap-1.5 shadow-md">
                      <Building2 className="w-3.5 h-3.5 text-ecoGreen shrink-0" />
                      <span className="truncate">{person.organization}</span>
                    </span>
                  </div>
                </div>

                {/* Profile Brief Info & CTA */}
                <div className="p-6 sm:p-7 sm:w-7/12 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white uppercase font-heading mb-2 group-hover:text-ecoGreen transition-colors">
                      {person.name}
                    </h3>
                    <div className="text-xs font-mono text-ecoGreen mb-3 leading-relaxed font-semibold line-clamp-3">
                      {person.designation}
                    </div>
                    <p className="text-xs text-softGrey leading-relaxed mb-6 line-clamp-4">
                      {person.shortBio}
                    </p>
                  </div>

                  {/* View CV Button */}
                  <div className="pt-4 border-t border-white/10">
                    <button
                      onClick={() => setSelectedMember(person)}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-forestGreen via-ecoGreen to-neonGreen text-[#0D1117] text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 hover:brightness-110 shadow-lg shadow-ecoGreen/25 active:scale-98"
                    >
                      <span>View Curriculum Vitae (CV)</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* FULL EXECUTIVE CV MODAL OVERLAY */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/90 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedMember(null)}
        >
          {/* Modal Container */}
          <div
            className="bg-[#0F1722] border border-white/15 rounded-2xl max-w-4xl w-full h-[96vh] sm:h-[92vh] overflow-hidden flex flex-col shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top CV Header Bar */}
            <div className="bg-[#141E2C] px-4 py-3 sm:px-6 sm:py-3.5 border-b border-white/10 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2 sm:gap-3">
                <FileText className="w-4 h-4 text-ecoGreen" />
                <span className="text-xs font-mono uppercase tracking-wider text-white font-bold">
                  Curriculum Vitae • Executive Profile
                </span>
              </div>
              <div className="flex items-center gap-2">
                {selectedMember.cvPdfUrl && (
                  <a
                    href={selectedMember.cvPdfUrl}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-ecoGreen/10 text-xs font-mono text-ecoGreen hover:bg-ecoGreen/20 border border-ecoGreen/30 transition-colors"
                    title="Download Original PDF CV"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Download PDF</span>
                  </a>
                )}
                {selectedMember.linkedin && (
                  <a
                    href={selectedMember.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 sm:px-3 sm:py-1.5 rounded-lg bg-slateDark text-xs font-mono text-softGrey hover:text-white border border-white/10 transition-colors flex items-center gap-1.5"
                    title="LinkedIn Profile"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
                    <span className="hidden sm:inline">LinkedIn</span>
                  </a>
                )}
                <button
                  onClick={() => setSelectedMember(null)}
                  className="p-2 rounded-lg bg-slateDark/90 text-softGrey hover:text-white border border-white/15 transition-colors active:scale-95"
                  aria-label="Close CV"
                >
                  <X className="w-5 h-5 text-ecoGreen" />
                </button>
              </div>
            </div>

            {/* Scrollable CV Document Body */}
            <div className="overflow-y-auto flex-1 p-4 sm:p-8 md:p-10 space-y-6 sm:space-y-8 bg-[#0B121C]">
              
              {/* CV HEADER SECTION */}
              <div className="border-b border-white/10 pb-6 sm:pb-8">
                <div className="flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-5">
                  {/* Name, Designation & Contacts */}
                  <div className="space-y-2.5 flex-1">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white uppercase font-heading tracking-tight leading-none">
                      {selectedMember.name}
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-ecoGreen font-mono font-medium leading-relaxed">
                      {selectedMember.designation}
                    </p>

                    <div className="flex flex-wrap gap-y-2 gap-x-4 text-xs font-mono text-softGrey pt-2">
                      {selectedMember.phone && (
                        <a href={`tel:${selectedMember.phone}`} className="flex items-center gap-1.5 hover:text-ecoGreen transition-colors">
                          <Phone className="w-3.5 h-3.5 text-ecoGreen" />
                          <span>{selectedMember.phone}</span>
                        </a>
                      )}
                      {selectedMember.location && (
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-neonGreen" />
                          <span>{selectedMember.location}</span>
                        </div>
                      )}
                      {selectedMember.email && (
                        <a href={`mailto:${selectedMember.email}`} className="flex items-center gap-1.5 hover:text-ecoGreen transition-colors">
                          <Mail className="w-3.5 h-3.5 text-ecoGreen" />
                          <span>{selectedMember.email}</span>
                        </a>
                      )}
                      {selectedMember.linkedin && (
                        <a href={selectedMember.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-ecoGreen transition-colors">
                          <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
                          <span>LinkedIn</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Passport / Executive Photo */}
                  <div className="relative w-28 h-36 sm:w-32 sm:h-40 rounded-xl overflow-hidden border-2 border-ecoGreen/50 shadow-xl bg-slateDark shrink-0 self-center sm:self-start">
                    <Image
                      src={selectedMember.portrait}
                      alt={selectedMember.name}
                      fill
                      className="object-cover object-top"
                      priority
                    />
                  </div>
                </div>
              </div>

              {/* 1. PROFESSIONAL PROFILE */}
              <div>
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-ecoGreen font-mono pb-2 border-b border-white/10 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-ecoGreen" />
                  Professional Profile
                </h2>
                <p className="text-xs sm:text-sm text-softGrey/90 leading-relaxed bg-[#111A26] p-4 rounded-xl border border-white/5">
                  {selectedMember.fullBio}
                </p>
              </div>

              {/* 2. CONSULTANCY VALUE PROPOSITION */}
              {selectedMember.consultancyProposition && (
                <div>
                  <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-ecoGreen font-mono pb-2 border-b border-white/10 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-ecoGreen" />
                    Consultancy & Operations Value Proposition
                  </h2>
                  <div className="bg-[#111A26] p-4 rounded-xl border-l-4 border-l-ecoGreen border-y border-r border-white/5">
                    <p className="text-xs sm:text-sm text-softGrey leading-relaxed">
                      {selectedMember.consultancyProposition}
                    </p>
                  </div>
                </div>
              )}

              {/* 3. CORE CONSULTANCY & OPERATIONAL SERVICES */}
              {selectedMember.consultancyServices && (
                <div>
                  <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-ecoGreen font-mono pb-2 border-b border-white/10 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-ecoGreen" />
                    Core Consultancy & Operational Services
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {selectedMember.consultancyServices.map((srv, idx) => (
                      <div key={idx} className="bg-[#111A26] p-4 rounded-xl border border-white/10 flex flex-col justify-between">
                        <div>
                          <h3 className="text-xs font-bold text-white uppercase font-heading mb-2 text-ecoGreen">
                            {srv.title}
                          </h3>
                          <p className="text-xs text-softGrey leading-relaxed">
                            {srv.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. CORE TECHNICAL & PROFESSIONAL COMPETENCIES / INTERESTS */}
              {selectedMember.coreInterests && (
                <div>
                  <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-ecoGreen font-mono pb-2 border-b border-white/10 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-ecoGreen" />
                    Core Technical & Professional Competencies
                  </h2>
                  <div className="bg-[#111A26] p-4 rounded-xl border border-white/5">
                    <ul className="space-y-2.5">
                      {selectedMember.coreInterests.map((interest, idx) => (
                        <li key={idx} className="text-xs text-softGrey flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-ecoGreen mt-1.5 shrink-0" />
                          <span>{interest}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* 5. PROFESSIONAL EXPERIENCE & INDUSTRY ENGAGEMENT */}
              <div>
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-ecoGreen font-mono pb-2 border-b border-white/10 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-ecoGreen" />
                  Professional Experience
                </h2>

                {selectedMember.experienceList ? (
                  <div className="border border-white/10 rounded-xl overflow-hidden bg-[#111A26]">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-[#162334] text-white border-b border-white/15 font-mono text-[11px] uppercase tracking-wider">
                            <th className="p-3 sm:p-3.5 font-bold">Role & Tenure</th>
                            <th className="p-3 sm:p-3.5 font-bold">Organization</th>
                            <th className="p-3 sm:p-3.5 font-bold">Key Responsibilities & Impact</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-softGrey">
                          {selectedMember.experienceList.map((exp, idx) => (
                            <tr key={idx} className="hover:bg-white/5 transition-colors">
                              <td className="p-3 sm:p-3.5 font-semibold text-white align-top whitespace-normal">
                                {exp.role}
                              </td>
                              <td className="p-3 sm:p-3.5 text-ecoGreen font-medium align-top whitespace-normal">
                                {exp.organization}
                              </td>
                              <td className="p-3 sm:p-3.5 text-softGrey/90 align-top whitespace-normal leading-relaxed">
                                {exp.domain}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <ul className="space-y-2 bg-[#111A26] p-4 rounded-xl border border-white/5">
                    {selectedMember.experience.map((exp, i) => (
                      <li key={i} className="text-xs text-softGrey flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-ecoGreen mt-1.5 shrink-0" />
                        <span>{exp}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* 6. ACADEMIC QUALIFICATIONS */}
              {selectedMember.academicQualifications && (
                <div>
                  <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-ecoGreen font-mono pb-2 border-b border-white/10 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-ecoGreen" />
                    Academic Qualifications
                  </h2>
                  <div className="bg-[#111A26] p-4 rounded-xl border border-white/5">
                    <ul className="space-y-2.5">
                      {selectedMember.academicQualifications.map((degree, idx) => (
                        <li key={idx} className="text-xs text-softGrey/95 flex items-start gap-2.5">
                          <GraduationCap className="w-4 h-4 text-ecoGreen mt-0.5 shrink-0" />
                          <span>{degree}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* 7. PROFESSIONAL CERTIFICATIONS & TRAINING */}
              {selectedMember.certifications && (
                <div>
                  <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-ecoGreen font-mono pb-2 border-b border-white/10 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-ecoGreen" />
                    Professional Certifications & Training
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedMember.certifications.map((cat, idx) => (
                      <div key={idx} className="bg-[#111A26] p-4 rounded-xl border border-white/10">
                        <h3 className="text-xs font-bold text-white uppercase font-heading mb-2.5 text-ecoGreen flex items-center gap-1.5">
                          <Award className="w-3.5 h-3.5" />
                          <span>{cat.category}</span>
                        </h3>
                        <ul className="space-y-2">
                          {cat.items.map((item, itemIdx) => (
                            <li key={itemIdx} className="text-xs text-softGrey flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-ecoGreen mt-1.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 8. SELECTED STARTUP & INSTITUTIONAL TRACK RECORD */}
              {selectedMember.startupAndTrackRecord && (
                <div>
                  <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-ecoGreen font-mono pb-2 border-b border-white/10 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-ecoGreen" />
                    Selected Startup & Institutional Track Record
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-[#111A26] border border-white/10">
                      <div className="text-xs font-bold text-white uppercase font-heading mb-1.5 text-ecoGreen">
                        Multi-Sector Venture Scaling
                      </div>
                      <p className="text-xs text-softGrey leading-relaxed">
                        {selectedMember.startupAndTrackRecord.ventureScaling}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#111A26] border border-white/10">
                      <div className="text-xs font-bold text-white uppercase font-heading mb-1.5 text-ecoGreen">
                        International Development Projects
                      </div>
                      <p className="text-xs text-softGrey leading-relaxed">
                        {selectedMember.startupAndTrackRecord.internationalProjects}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* FOOTER ACTIONS */}
              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <a
                  href={`mailto:${selectedMember.email}?subject=Consultancy%20Inquiry%20-%20${encodeURIComponent(selectedMember.name)}`}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-forestGreen via-ecoGreen to-neonGreen text-[#0D1117] font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send Direct Inquiry</span>
                </a>

                <button
                  onClick={() => setSelectedMember(null)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slateDark hover:bg-slateDark/80 text-white text-xs font-bold uppercase tracking-wider border border-white/10 text-center"
                >
                  Close CV View
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
}
