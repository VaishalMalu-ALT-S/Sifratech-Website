"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Briefcase,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Award,
  Users,
  ShieldCheck,
  X,
} from "lucide-react";
import confetti from "canvas-confetti";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookCallModal } from "@/components/BookCallModal";
import { SubpageHero } from "@/components/SubpageHero";
import { careerRoles, CareerRole } from "@/data/careers";

export default function CareersPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<CareerRole | null>(null);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [activeDepartment, setActiveDepartment] = useState<string>("All");

  const [applyForm, setApplyForm] = useState({
    name: "",
    email: "",
    phone: "",
    yearsOfExp: "5-7 Years",
    location: "UAE",
    linkedin: "",
    coverNote: "",
  });
  const [applySubmitted, setApplySubmitted] = useState(false);

  const departments = ["All", "Enterprise ERP Practice", "Human Capital Management Practice", "Cloud Architecture & Integration", "Engineering & SCM Practice"];

  const filteredRoles = activeDepartment === "All"
    ? careerRoles
    : careerRoles.filter((r) => r.department === activeDepartment);

  const handleApplyClick = (role: CareerRole) => {
    setSelectedRole(role);
    setApplyModalOpen(true);
    setApplySubmitted(false);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApplySubmitted(true);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenBookCall={() => setModalOpen(true)} />

      <main className="flex-1">
        <SubpageHero
          badge="Senior-Led Enterprise Practice"
          title="Build Sovereign GCC Systems."
          titleHighlight="Join SIFRA TECH."
          description="We are actively hiring senior Oracle Fusion Cloud, EBS, and OIC architects across Dubai Internet City, Riyadh, and Doha. Work on mission-critical transformations that power the Middle East's largest enterprises."
          breadcrumbs={[{ label: "Careers" }]}
          ctaText="Explore Open Positions"
          onCtaClick={() => {
            const el = document.getElementById("roles");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          secondaryCtaText="Learn About Us"
          secondaryCtaHref="/#about-us"
        />

        {/* Benefits Grid */}
        <section className="py-12 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#1e4cd6] flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Tax-Free Executive Packages</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Competitive salaries, family health insurance, annual flights, and performance bonuses.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#1e4cd6] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Flagship GCC Projects</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Deploy complex architectures for multi-billion-dollar conglomerates and sovereign entities.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#1e4cd6] flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Peer Architecture Level</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Collaborate directly with veteran Oracle architects — zero bureaucracy, pure technical excellence.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#1e4cd6] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">GCC Mobility Hubs</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Opportunities across our regional offices in Dubai, Riyadh, and Doha with full relocation support.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Open Roles Section */}
        <section id="roles" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold text-[#1e4cd6] uppercase tracking-wider">
                Current Opportunities
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                Open Consulting &amp; Engineering Roles
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Filter by practice area or submit an open inquiry for our leadership talent pool.
              </p>
            </div>

            {/* Department Filter */}
            <div className="flex flex-wrap items-center gap-2 mb-10">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setActiveDepartment(dept)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    activeDepartment === dept
                      ? "bg-[#081b47] text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>

            {/* Roles List */}
            <div className="space-y-6">
              {filteredRoles.map((role) => (
                <div
                  key={role.id}
                  className="p-6 sm:p-8 rounded-3xl border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 group"
                >
                  <div className="space-y-3 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                      <span className="bg-blue-50 text-[#1e4cd6] px-2.5 py-0.5 rounded-md">
                        {role.department}
                      </span>
                      <span className="text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {role.location}
                      </span>
                      <span className="text-slate-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {role.experience}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#1e4cd6] transition-colors">
                      {role.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {role.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {role.qualifications.slice(0, 2).map((q, qIdx) => (
                        <div key={qIdx} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{q}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                    <button
                      onClick={() => handleApplyClick(role)}
                      className="bg-[#081b47] hover:bg-[#1e4cd6] text-white font-bold text-xs px-6 py-3 rounded-full transition-all duration-200 shadow-md shadow-blue-950/15 hover:scale-[1.02] active:scale-95"
                    >
                      Apply for Role
                    </button>
                    <span className="text-[11px] text-slate-400 font-medium">
                      Direct Principal Review
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Role Application Modal */}
      {applyModalOpen && selectedRole && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setApplyModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in zoom-in-95 duration-200 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setApplyModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            {!applySubmitted ? (
              <div>
                <div className="mb-6 space-y-1">
                  <span className="text-xs font-bold text-[#1e4cd6] bg-blue-50 px-2.5 py-0.5 rounded-full">
                    {selectedRole.department}
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                    {selectedRole.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Submit your credentials directly to our practice directors in {selectedRole.location}.
                  </p>
                </div>

                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Tariq Mansoor"
                        value={applyForm.name}
                        onChange={(e) => setApplyForm({ ...applyForm, name: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600"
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
                        value={applyForm.email}
                        onChange={(e) => setApplyForm({ ...applyForm, email: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+971 50 123 4567"
                        value={applyForm.phone}
                        onChange={(e) => setApplyForm({ ...applyForm, phone: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Current Location
                      </label>
                      <select
                        value={applyForm.location}
                        onChange={(e) => setApplyForm({ ...applyForm, location: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 bg-white"
                      >
                        <option value="UAE">United Arab Emirates</option>
                        <option value="KSA">Saudi Arabia</option>
                        <option value="Qatar">Qatar</option>
                        <option value="Other">Other Region / Relocating</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      LinkedIn Profile or Portfolio URL
                    </label>
                    <input
                      type="url"
                      placeholder="https://linkedin.com/in/yourprofile"
                      value={applyForm.linkedin}
                      onChange={(e) => setApplyForm({ ...applyForm, linkedin: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Key Oracle Projects / Certifications
                    </label>
                    <textarea
                      rows={3}
                      placeholder="List your relevant full-lifecycle Oracle Cloud implementations and certifications..."
                      value={applyForm.coverNote}
                      onChange={(e) => setApplyForm({ ...applyForm, coverNote: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-[#081b47] hover:bg-[#1e4cd6] text-white font-bold text-xs py-3 rounded-full transition-colors shadow-md shadow-blue-950/15"
                    >
                      Submit Confidential Application
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="py-8 text-center space-y-4">
                <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Application Received
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-slate-900">{applyForm.name}</span>. Our practice lead for{" "}
                  <span className="font-semibold text-slate-900">{selectedRole.title}</span> has received your credentials and will reach out to{" "}
                  <span className="font-semibold text-slate-900">{applyForm.email}</span> within 2 business days.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setApplyModalOpen(false)}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-6 py-2.5 rounded-full transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer onOpenBookCall={() => setModalOpen(true)} />

      <BookCallModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTopic="Careers General Inquiry"
      />
    </div>
  );
}
