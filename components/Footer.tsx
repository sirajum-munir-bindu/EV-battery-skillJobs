"use client";

import React from "react";
import Image from "next/image";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const institutionalPartners = [
    {
      name: "Daffodil International University",
      shortName: "Daffodil Int. University",
      role: "Host Academic Institution",
      src: "/logos/diu-logo.png",
      alt: "Daffodil International University Crest Logo",
    },
    {
      name: "Department of Robotics & Mechatronics Engineering",
      shortName: "Department of RME",
      role: "Mechatronics & Lab Partner",
      src: "/logos/rme-logo.jpg",
      alt: "Department of RME Daffodil International University Logo",
    },
    {
      name: "Industrial Innovation Centre (DIU)",
      shortName: "Industrial Innovation Centre",
      role: "Technology & Incubation",
      src: "/logos/iic-logo.png",
      alt: "Industrial Innovation Centre Daffodil International University Logo",
    },
    {
      name: "Greenery Institute of Science & Technology",
      shortName: "Greenery Institute",
      role: "Clean Tech & Research Partner",
      src: "/logos/greenery-logo.jpg",
      alt: "Greenery Institute of Science & Technology Logo",
    },
  ];

  return (
    <footer className="bg-[#080B0F] border-t border-white/10 text-softGrey pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="relative w-12 h-10 rounded-lg overflow-hidden border border-white/10 bg-[#0D1117] p-0.5 shadow-lg flex items-center justify-center">
                <Image
                  src="/logo.jpg"
                  alt="SkillJobs Daffodil EV R&D Logo"
                  width={48}
                  height={40}
                  className="object-contain w-full h-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold tracking-wider text-white uppercase font-heading">
                  SkillJobs–Daffodil
                </span>
                <span className="text-[10px] tracking-widest text-softGrey uppercase font-mono">
                  Mobility Intelligence & EV R&D Centre
                </span>
              </div>
            </div>

            <p className="text-xs text-softGrey/80 leading-relaxed mb-6 max-w-sm">
              Bangladesh&apos;s strategic institutional initiative dedicated to automotive intelligence, electric mobility, advanced battery technology, charging infrastructure and industry-driven workforce development.
            </p>

            {/* Quick Institutional Partner Badges */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-softGrey/60 block">
                Institutional Affiliations
              </span>
              <div className="flex items-center gap-2.5 flex-wrap">
                {institutionalPartners.map((partner, idx) => (
                  <div
                    key={idx}
                    title={`${partner.name} — ${partner.role}`}
                    className="relative w-9 h-9 rounded-lg bg-white p-1 border border-white/10 shadow-sm flex items-center justify-center hover:scale-110 hover:border-ecoGreen transition-all cursor-pointer"
                  >
                    <Image
                      src={partner.src}
                      alt={partner.alt}
                      width={36}
                      height={36}
                      className="object-contain w-full h-full"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Nav Column 1 */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase font-heading tracking-wider mb-4">
              Institutional
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <a href="#hero" className="hover:text-ecoGreen transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-ecoGreen transition-colors">About Initiative</a>
              </li>
              <li>
                <a href="#collaboration" className="hover:text-ecoGreen transition-colors">Strategic Pillars</a>
              </li>
              <li>
                <a href="#our-people" className="hover:text-ecoGreen transition-colors">Our People</a>
              </li>
              <li>
                <a href="#impact" className="hover:text-ecoGreen transition-colors">Expected Impact</a>
              </li>
            </ul>
          </div>

          {/* Nav Column 2 */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase font-heading tracking-wider mb-4">
              Research & Labs
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <a href="#research-areas" className="hover:text-ecoGreen transition-colors">10 Workstreams</a>
              </li>
              <li>
                <a href="#rd-lab" className="hover:text-ecoGreen transition-colors">EV Battery R&D</a>
              </li>
              <li>
                <a href="#rd-lab" className="hover:text-ecoGreen transition-colors">Charging Systems</a>
              </li>
              <li>
                <a href="#rd-lab" className="hover:text-ecoGreen transition-colors">Powertrain Engineering</a>
              </li>
              <li>
                <a href="#workforce" className="hover:text-ecoGreen transition-colors">Workforce Tracks</a>
              </li>
            </ul>
          </div>

          {/* Nav Column 3 */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase font-heading tracking-wider mb-4">
              Platform & Access
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <a href="#platform" className="hover:text-ecoGreen transition-colors">Digital Platform</a>
              </li>
              <li>
                <a href="#roadmap" className="hover:text-ecoGreen transition-colors">24-Month Roadmap</a>
              </li>
              <li>
                <a href="#partnership" className="hover:text-ecoGreen transition-colors">Partnership Protocol</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-ecoGreen transition-colors">Contact Steering Team</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Institutional & Partner Ecosystem Section */}
        <div className="py-10 border-b border-white/5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-6">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-ecoGreen font-semibold block">
                Collaborative Framework
              </span>
              <h3 className="text-sm font-bold text-white uppercase font-heading tracking-wide">
                Institutional & Research Partners
              </h3>
            </div>
            <p className="text-xs text-softGrey/60 font-mono">
              Strategic Academic & Industrial Alliance
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {institutionalPartners.map((partner, index) => (
              <div
                key={index}
                className="bg-[#0D1117]/80 hover:bg-[#0D1117] border border-white/10 hover:border-ecoGreen/50 rounded-xl p-4 flex items-center gap-3.5 transition-all duration-300 group shadow-lg"
              >
                <div className="relative w-12 h-12 rounded-lg bg-white p-1 shrink-0 flex items-center justify-center shadow-md overflow-hidden group-hover:scale-105 transition-transform">
                  <Image
                    src={partner.src}
                    alt={partner.alt}
                    width={48}
                    height={48}
                    className="object-contain w-full h-full"
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold text-white uppercase font-heading tracking-tight truncate group-hover:text-ecoGreen transition-colors">
                    {partner.shortName}
                  </span>
                  <span className="text-[11px] text-softGrey/80 font-sans line-clamp-1 leading-snug">
                    {partner.name}
                  </span>
                  <span className="text-[9px] font-mono text-ecoGreen uppercase tracking-wider mt-0.5 font-medium">
                    {partner.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tagline & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-left">
            <span className="text-xs font-mono uppercase tracking-widest text-ecoGreen font-semibold">
              Research. Engineer. Analyse. Innovate. Commercialise.
            </span>
            <span className="text-xs text-softGrey/60 font-mono">
              © 2026 SkillJobs–Daffodil Mobility Intelligence & EV R&D Centre. All rights reserved.
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slateDark border border-white/10 text-softGrey hover:text-white hover:border-ecoGreen transition-all flex items-center gap-1.5 text-xs font-mono"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-ecoGreen" />
          </button>
        </div>

        {/* Proposed Institutional Status Footnote */}
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-[11px] text-softGrey/50 font-sans max-w-4xl mx-auto leading-relaxed">
            Institutional Note: The SkillJobs–Daffodil Mobility Intelligence & EV R&D Centre and proposed collaboration with Global Mobility represent a strategic development proposal subject to governance approvals, due diligence, and formal definitive agreements.
          </p>
        </div>
      </div>
    </footer>
  );
}
