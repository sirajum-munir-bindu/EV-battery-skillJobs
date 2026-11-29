"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Mail, ArrowRight, CheckCircle2, Send } from "lucide-react";

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    category: "Research Collaboration",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#0D1117] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading and Context */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slateDark border border-white/10 text-ecoGreen text-xs font-mono uppercase tracking-wider mb-4">
              SECTION 13 — CONTACT & CALL TO ACTION
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase tracking-tight font-heading leading-tight mb-6">
              Let&apos;s Engineer the Future of Mobility Together.
            </h2>
            <p className="text-base sm:text-lg text-softGrey leading-relaxed font-editorial mb-8">
              Join us in connecting research, technology, industry and talent to shape Bangladesh&apos;s emerging electric mobility ecosystem.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:EV-battery@skill.jobs?subject=Institutional%20Inquiry%20-%20SkillJobs%20Daffodil%20EV%20Centre"
                className="px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-forestGreen via-ecoGreen to-neonGreen text-[#0D1117] hover:brightness-110 transition-all shadow-md shadow-ecoGreen/25 flex items-center gap-2"
              >
                <span>Contact Our Team</span>
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="#about"
                className="px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-slateDark hover:bg-slateDark/80 border border-white/15 text-white transition-all flex items-center gap-2 hover:border-ecoGreen/40"
              >
                <span>Explore the Initiative</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Direct Institutional Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="glass-panel rounded-2xl p-8 sm:p-10 border border-white/15">
              <h3 className="text-xl font-bold text-white uppercase font-heading mb-2">
                Initiate Strategic Dialogue
              </h3>
              <p className="text-xs text-softGrey mb-6">
                Submit an inquiry directly to the steering committee at <span className="text-ecoGreen font-mono">EV-battery@skill.jobs</span>.
              </p>

              {formSubmitted ? (
                <div className="p-6 rounded-xl bg-slateDark/80 border border-ecoGreen/40 text-center py-10">
                  <CheckCircle2 className="w-12 h-12 text-ecoGreen mx-auto mb-4" />
                  <h4 className="text-lg font-bold text-white uppercase font-heading mb-2">
                    Inquiry Received
                  </h4>
                  <p className="text-xs text-softGrey max-w-sm mx-auto mb-6">
                    Thank you for your interest. A copy has been drafted for dispatch to <span className="text-white font-mono">EV-battery@skill.jobs</span>.
                  </p>
                  <a
                    href={`mailto:EV-battery@skill.jobs?subject=Inquiry from ${encodeURIComponent(formData.name)} (${encodeURIComponent(formData.organization)})&body=${encodeURIComponent(formData.message)}`}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-forestGreen via-ecoGreen to-neonGreen text-[#0D1117] font-bold text-xs uppercase tracking-wider"
                  >
                    <span>Launch in Mail Client</span>
                    <Send className="w-3.5 h-3.5" />
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-softGrey mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Dr. / Engr. / Director"
                      className="w-full px-4 py-3 rounded-xl bg-slateDark/60 border border-white/10 text-xs text-white focus:outline-none focus:border-ecoGreen transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-softGrey mb-1.5">
                      Institution / Company
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="e.g. Automotive OEM / University / Energy Utility"
                      className="w-full px-4 py-3 rounded-xl bg-slateDark/60 border border-white/10 text-xs text-white focus:outline-none focus:border-ecoGreen transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-softGrey mb-1.5">
                        Official Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@institution.com"
                        className="w-full px-4 py-3 rounded-xl bg-slateDark/60 border border-white/10 text-xs text-white focus:outline-none focus:border-ecoGreen transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-softGrey mb-1.5">
                        Inquiry Scope
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slateDark border border-white/10 text-xs text-white focus:outline-none focus:border-ecoGreen transition-colors"
                      >
                        <option value="Research Collaboration">Research Collaboration</option>
                        <option value="Workforce & Training">Workforce & Training</option>
                        <option value="OEM Testing & Homologation">OEM Testing & Homologation</option>
                        <option value="Digital Platform Subscription">Platform Subscription</option>
                        <option value="General Strategic Inquiry">General Strategic Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-softGrey mb-1.5">
                      Message / Objective
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Outline your prospective collaboration, research mandate or technical inquiry..."
                      className="w-full px-4 py-3 rounded-xl bg-slateDark/60 border border-white/10 text-xs text-white focus:outline-none focus:border-ecoGreen transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-forestGreen via-ecoGreen to-neonGreen text-[#0D1117] hover:brightness-110 transition-all shadow-md shadow-ecoGreen/25 flex items-center justify-center gap-2"
                  >
                    <span>Submit Inquiry to Steering Committee</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
