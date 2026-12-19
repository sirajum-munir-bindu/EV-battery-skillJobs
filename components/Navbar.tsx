"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight, ChevronRight } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Track scroll position to update navbar background and active links
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = [
        "hero",
        "about",
        "collaboration",
        "research-areas",
        "rd-lab",
        "our-people",
        "courses",
        "platform",
        "partnership",
        "contact",
      ];

      const scrollPosition = window.scrollY + 120;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          const height = rect.height;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Ensure body scroll is properly managed when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: "Home", href: "#hero", id: "hero" },
    { label: "About", href: "#about", id: "about" },
    { label: "Research Areas", href: "#research-areas", id: "research-areas" },
    { label: "R&D Lab", href: "#rd-lab", id: "rd-lab" },
    { label: "Our People", href: "#our-people", id: "our-people" },
    { label: "Courses", href: "#courses", id: "courses" },
    { label: "Platform", href: "#platform", id: "platform" },
    { label: "Partnership", href: "#partnership", id: "partnership" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const targetId = href.replace("#", "");
    
    setTimeout(() => {
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const headerOffset = 84;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }, 100);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || mobileMenuOpen
            ? "bg-[#0D1117] border-b border-white/10 shadow-2xl py-3"
            : "bg-[#0D1117]/90 md:bg-transparent backdrop-blur-md md:backdrop-blur-none py-3.5 md:py-5 border-b border-white/5 md:border-b-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2">
            {/* Brand Logo & Name */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#hero");
              }}
              className="flex items-center gap-2.5 sm:gap-3 shrink-0 focus:outline-none"
            >
              <div className="relative w-10 h-8 sm:w-12 sm:h-10 rounded-lg overflow-hidden border border-white/15 bg-[#0D1117] p-0.5 shadow-md flex items-center justify-center">
                <Image
                  src="/logo.jpg"
                  alt="SkillJobs Daffodil EV R&D Logo"
                  width={48}
                  height={40}
                  className="object-contain w-full h-full"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xs sm:text-sm font-bold tracking-wider text-white uppercase font-heading whitespace-nowrap">
                  SkillJobs–Daffodil
                </span>
                <span className="text-[9px] sm:text-[11px] tracking-wide sm:tracking-widest text-softGrey uppercase font-mono whitespace-nowrap">
                  Mobility Intelligence & EV R&D
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center space-x-4 2xl:space-x-6">
              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`text-[11px] uppercase tracking-wider font-semibold transition-all relative py-1.5 whitespace-nowrap ${
                      isActive
                        ? "text-ecoGreen font-bold"
                        : "text-softGrey hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-ecoGreen to-neonGreen rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Desktop Right CTA */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("#contact");
                }}
                className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-forestGreen via-ecoGreen to-neonGreen text-[#0D1117] hover:brightness-110 hover:shadow-lg hover:shadow-ecoGreen/30 transition-all flex items-center gap-1.5 shadow-sm shadow-ecoGreen/20"
              >
                <span>Explore Initiative</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* 3-Dash Hamburger Button for Mobile & Tablet */}
            <div className="xl:hidden flex items-center">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2.5 rounded-xl bg-slateDark border border-white/20 text-white hover:text-ecoGreen hover:border-ecoGreen/50 focus:outline-none transition-all active:scale-95 shadow-lg select-none relative z-50 cursor-pointer"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-ecoGreen" />
                ) : (
                  <Menu className="w-6 h-6 text-white" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* INLINE MOBILE MENU (Inside Header so it cannot be blocked by z-index or stack order) */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-white/10 bg-[#0D1117] px-4 py-5 shadow-2xl max-h-[calc(100vh-64px)] overflow-y-auto">
            <div className="flex flex-col space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-widest text-ecoGreen px-3 pb-2 border-b border-white/10 mb-2 flex items-center justify-between">
                <span>Navigation Menu</span>
                <span className="text-[9px] text-softGrey/60">Select section</span>
              </div>

              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className={`w-full text-left text-sm font-semibold uppercase tracking-wider py-3 px-3.5 rounded-xl transition-all flex items-center justify-between cursor-pointer ${
                      isActive
                        ? "bg-slateDark text-ecoGreen border-l-4 border-l-ecoGreen font-bold"
                        : "text-softGrey hover:text-white hover:bg-slateDark/50"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span className="w-2 h-2 rounded-full bg-ecoGreen shadow-[0_0_8px_#22C55E]" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-softGrey/40" />
                    )}
                  </button>
                );
              })}

              {/* Mobile CTA */}
              <div className="pt-4 mt-2">
                <button
                  type="button"
                  onClick={() => handleNavClick("#contact")}
                  className="w-full text-center py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-forestGreen via-ecoGreen to-neonGreen text-[#0D1117] shadow-lg shadow-ecoGreen/25 active:scale-98 transition-transform cursor-pointer"
                >
                  Explore Our Initiative
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Backdrop overlay for outside clicking */}
      {mobileMenuOpen && (
        <div
          className="xl:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
}
