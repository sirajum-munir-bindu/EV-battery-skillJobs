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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-white/5">
          {/* Brand & Partner Column */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-between">
            <div>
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

              <p className="text-xs text-softGrey/80 leading-relaxed mb-6 max-w-xl">
                Bangladesh&apos;s strategic institutional initiative dedicated to automotive intelligence, electric mobility, advanced battery technology, charging infrastructure and industry-driven workforce development.
              </p>
            </div>

            {/* Collaborative Framework / Institutional & Research Partners Section */}
            <div className="pt-5 border-t border-white/5 space-y-3.5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-ecoGreen font-semibold block">
                    Collaborative Framework
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-white uppercase font-heading tracking-wide">
                    Institutional & Research Partners
                  </h4>
                </div>
              </div>

              {/* Cards Grid: 1 col on mobile phone, 2 cols on tablet/desktop */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                {institutionalPartners.map((partner, index) => (
                  <div
                    key={index}
                    className="bg-[#0D1117] hover:bg-[#121820] border border-white/10 hover:border-ecoGreen/50 rounded-2xl p-3 sm:p-3.5 flex items-center gap-3.5 sm:gap-4 transition-all duration-300 group shadow-md"
                  >
                    {/* Enlarged Logo Container: Prominent on both mobile and web */}
                    <div className="relative w-20 h-20 sm:w-20 sm:h-20 rounded-xl bg-white p-2 shrink-0 flex items-center justify-center shadow-md overflow-hidden group-hover:scale-105 transition-transform border border-white/10">
                      <Image
                        src={partner.src}
                        alt={partner.alt}
                        width={80}
                        height={80}
                        className="object-contain max-h-full max-w-full"
                      />
                    </div>
                    <div className="flex flex-col min-w-0 flex-1 justify-center">
                      <span className="text-xs sm:text-sm font-bold text-white uppercase font-heading tracking-tight group-hover:text-ecoGreen transition-colors leading-tight">
                        {partner.shortName}
                      </span>
                      <span className="text-[11px] sm:text-xs text-softGrey/80 font-sans leading-tight mt-1 line-clamp-1">
                        {partner.name}
                      </span>
                      <span className="text-[9px] sm:text-[10px] font-mono text-ecoGreen uppercase tracking-wider mt-1.5 font-semibold leading-none">
                        {partner.role}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Nav Column 1 */}
          <div className="lg:col-span-2">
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
          <div className="lg:col-span-2">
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
          <div className="lg:col-span-2">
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
