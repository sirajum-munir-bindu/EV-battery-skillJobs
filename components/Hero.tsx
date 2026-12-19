"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, ChevronDown, Activity, BatteryMedium, Cpu, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Graphic Layers */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 mix-blend-luminosity scale-105 transition-transform duration-1000"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=2000&q=85')`
          }}
        />
        {/* Radial atmospheric glows aligned with Logo's eco green */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D1117]/80 via-[#0D1117]/90 to-[#0D1117]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-ecoGreen/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[350px] bg-neonGreen/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-tech-mesh opacity-70 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Institutional Badge with Logo Feature */}
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slateDark/90 border border-ecoGreen/30 backdrop-blur-md mb-8 shadow-lg shadow-ecoGreen/10">
          <div className="relative w-6 h-5 overflow-hidden rounded">
            <Image
              src="/logo.jpg"
              alt="EV Battery SkillJobs Daffodil logo"
              width={24}
              height={20}
              className="object-contain w-full h-full"
            />
          </div>
          <span className="text-xs uppercase tracking-widest text-ecoGreen font-mono font-medium">
            EV Battery SkillJobs · Research &amp; Engineering Initiative
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white uppercase max-w-5xl leading-[1.12] sm:leading-[1.08] mb-5 sm:mb-6 font-heading">
          Engineering the <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neonGreen to-ecoGreen">Future of Mobility.</span>
        </h1>

        {/* Supporting Headline */}
        <h2 className="text-base sm:text-xl md:text-2xl font-light text-softGrey max-w-3xl leading-relaxed mb-5 sm:mb-6 font-editorial">
          Connecting Global Automotive Intelligence, Engineering Innovation and Bangladesh&apos;s Emerging EV Ecosystem.
        </h2>

        {/* Short Description */}
        <p className="text-xs sm:text-base text-softGrey/85 max-w-2xl leading-relaxed mb-8 sm:mb-10">
          EV Battery SkillJobs (SkillJobs–Daffodil) is an integrated research and innovation initiative dedicated to EV battery technology, automotive intelligence, charging infrastructure, and industry-driven workforce development in Bangladesh.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16">
          <a
            href="#research-areas"
            className="w-full sm:w-auto px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-forestGreen via-ecoGreen to-neonGreen text-[#0D1117] hover:brightness-110 transition-all shadow-lg shadow-ecoGreen/25 flex items-center justify-center gap-2 group"
          >
            <span>Explore Research Areas</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#about"
            className="w-full sm:w-auto px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-wider bg-slateDark/80 hover:bg-slateDark border border-white/15 text-white transition-all flex items-center justify-center gap-2 hover:border-ecoGreen/40"
          >
            <span>Discover Our Vision</span>
          </a>
        </div>

        {/* Strategic Metrics / Highlight Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-4xl pt-6 border-t border-white/10 text-left">
          <div className="p-4 rounded-xl bg-slateDark/40 border border-white/5 backdrop-blur-sm group hover:border-ecoGreen/30 transition-colors">
            <div className="flex items-center gap-2 text-ecoGreen mb-1">
              <Activity className="w-4 h-4" />
              <span className="text-xs uppercase font-mono tracking-wider">Workstreams</span>
            </div>
            <div className="text-2xl font-bold font-heading text-white">10 Core</div>
            <div className="text-[11px] text-softGrey">Automotive & EV Intelligence</div>
          </div>

          <div className="p-4 rounded-xl bg-slateDark/40 border border-white/5 backdrop-blur-sm group hover:border-ecoGreen/30 transition-colors">
            <div className="flex items-center gap-2 text-neonGreen mb-1">
              <Cpu className="w-4 h-4" />
              <span className="text-xs uppercase font-mono tracking-wider">R&D Lab</span>
            </div>
            <div className="text-2xl font-bold font-heading text-white">05 Divisions</div>
            <div className="text-[11px] text-softGrey">Advanced Applied Engineering</div>
          </div>

          <div className="p-4 rounded-xl bg-slateDark/40 border border-white/5 backdrop-blur-sm group hover:border-ecoGreen/30 transition-colors">
            <div className="flex items-center gap-2 text-ecoGreen mb-1">
              <BatteryMedium className="w-4 h-4" />
              <span className="text-xs uppercase font-mono tracking-wider">Pathways</span>
            </div>
            <div className="text-2xl font-bold font-heading text-white">09 Careers</div>
            <div className="text-[11px] text-softGrey">Workforce & Certification</div>
          </div>

          <div className="p-4 rounded-xl bg-slateDark/40 border border-white/5 backdrop-blur-sm group hover:border-ecoGreen/30 transition-colors">
            <div className="flex items-center gap-2 text-softGrey mb-1">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs uppercase font-mono tracking-wider">Roadmap</span>
            </div>
            <div className="text-2xl font-bold font-heading text-white">04 Phases</div>
            <div className="text-[11px] text-softGrey">Foundation to Regional Scale</div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-14 flex flex-col items-center gap-2">
          <span className="text-[10px] font-mono tracking-[0.25em] text-softGrey/70 uppercase">
            SCROLL TO EXPLORE
          </span>
          <ChevronDown className="w-4 h-4 text-ecoGreen animate-bounce" />
        </div>
      </div>
    </section>
  );
}
