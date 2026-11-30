"use client";

import React, { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Calendar,
} from "lucide-react";
import confetti from "canvas-confetti";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SubpageHero } from "@/components/SubpageHero";

export default function BookACallPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    region: "UAE",
    module: "Oracle Fusion Cloud Migration",
    timeline: "1-3 Months",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.company.trim()) {
      setError("Please fill in your name, work email, and company.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenBookCall={() => {}} />

      <main className="flex-1">
        <SubpageHero
          badge="Direct Architect Access"
          title="Schedule an Executive"
          titleHighlight="Discovery Briefing."
          description="Engage directly with our senior GCC Oracle enterprise architects to evaluate Fusion Cloud migration viability, ZATCA Phase 2 compliance readiness, and legacy EBS modernization timelines."
          breadcrumbs={[{ label: "Book a Call" }]}
        />

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Form Container */}
              <div className="lg:col-span-7 bg-[#f8fafd] border border-blue-100 rounded-3xl p-6 sm:p-10 shadow-sm">
                {!submitted ? (
                  <div>
                    <div className="mb-6 space-y-1">
                      <span className="text-xs font-bold text-[#1e4cd6] uppercase tracking-wider">
                        Initial Scope Consultation
                      </span>
                      <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                        Tell Us About Your Implementation
                      </h2>
                      <p className="text-xs text-slate-600">
                        All technical discussions are governed by strict GCC enterprise mutual NDA standards.
                      </p>
                    </div>

                    {error && (
                      <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium border border-red-200">
                        {error}
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Tariq Mansoor"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Work Email *
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="name@enterprise.ae"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-600"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Company or Entity *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Enterprise Name"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Phone / WhatsApp
                          </label>
                          <input
                            type="tel"
                            placeholder="+971 50 123 4567"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-600"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Operating Region
                          </label>
                          <select
                            value={formData.region}
                            onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-600"
                          >
                            <option value="UAE">United Arab Emirates (UAE)</option>
                            <option value="KSA">Kingdom of Saudi Arabia (KSA)</option>
                            <option value="Qatar">State of Qatar</option>
                            <option value="Oman/Kuwait">Oman / Kuwait / Bahrain</option>
                            <option value="Other">Other Region</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Primary Focus Area
                          </label>
                          <select
                            value={formData.module}
                            onChange={(e) => setFormData({ ...formData, module: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-600"
                          >
                            <option value="Oracle Fusion Cloud Migration">Oracle Fusion Cloud Migration</option>
                            <option value="Oracle EBS Support & Upgrades">Oracle EBS Support & Upgrades</option>
                            <option value="Supply Chain & Manufacturing (SCM)">Supply Chain & Manufacturing (SCM)</option>
                            <option value="HCM & Localized GCC Payroll">HCM & Localized GCC Payroll</option>
                            <option value="Oracle PPM (Project Management)">Oracle PPM (Project Management)</option>
                            <option value="OIC Middleware & Integrations">OIC Middleware & Integrations</option>
                            <option value="Enterprise AI Solutions">Enterprise AI Solutions</option>
                            <option value="ZATCA Phase 2 & Tax Compliance">ZATCA Phase 2 & Tax Compliance</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Project Context or Key Objectives
                        </label>
                        <textarea
                          rows={3}
                          placeholder="Current ERP footprint, timeline, specific compliance mandates..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-600"
                        />
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full bg-[#081b47] hover:bg-[#1e4cd6] disabled:bg-slate-300 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-full transition-all duration-200 shadow-md shadow-blue-950/15"
                        >
                          {loading ? "Confirming Session..." : "Confirm Discovery Session"}
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                      Discovery Session Confirmed
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>. A principal Oracle solutions architect from our{" "}
                      <span className="font-semibold text-slate-900">{formData.region}</span> practice will email you at{" "}
                      <span className="font-semibold text-slate-900">{formData.email}</span> within 4 business hours with calendar invites and technical scope notes.
                    </p>
                  </div>
                )}
              </div>

              {/* Regional Office Hubs Sidebar */}
              <div className="lg:col-span-5 space-y-6">
                <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-lg shadow-blue-950/5 space-y-6">
                  <span className="text-xs font-bold text-[#1e4cd6] uppercase tracking-wider block">
                    Regional Presence
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">
                    GCC Operations &amp; Hubs
                  </h3>

                  <div className="space-y-4 text-xs text-slate-600">
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                      <div className="font-bold text-slate-900 text-sm">Dubai Practice (HQ)</div>
                      <p>Dubai Internet City, Building 3, Level 4, Dubai, UAE</p>
                      <p className="text-slate-500 font-medium">uae@sifratech.com • +971 4 123 4567</p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                      <div className="font-bold text-slate-900 text-sm">Riyadh Practice</div>
                      <p>King Fahd Road, Al Olaya District, Riyadh, KSA</p>
                      <p className="text-slate-500 font-medium">ksa@sifratech.com • +966 11 234 5678</p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                      <div className="font-bold text-slate-900 text-sm">Doha Practice</div>
                      <p>West Bay Financial District, Tornado Tower, Doha, Qatar</p>
                      <p className="text-slate-500 font-medium">qatar@sifratech.com • +974 44 345 6789</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-[#081b47] text-white space-y-3">
                  <div className="flex items-center gap-2 text-sky-300 font-bold text-xs uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Confidentiality Guaranteed</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    All architectural dialogues, sizing queries, and ERP version assessments are strictly covered under mutual nondisclosure agreements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenBookCall={() => {}} />
    </div>
  );
}
