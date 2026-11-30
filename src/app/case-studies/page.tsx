"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookCallModal } from "@/components/BookCallModal";
import { SubpageHero } from "@/components/SubpageHero";
import { caseStudies } from "@/data/case-studies";

export default function CaseStudiesOverviewPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState("Case Study Consultation");
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const handleOpenBook = (topic?: string) => {
    setModalTopic(topic || "Case Study Consultation");
    setModalOpen(true);
  };

  const tags = ["All", "Oracle PPM", "ZATCA Phase 2", "Oracle OIC", "Oracle HCM Cloud"];

  const filteredCases = selectedTag === "All"
    ? caseStudies
    : caseStudies.filter((cs) => cs.tags.includes(selectedTag));

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenBookCall={() => handleOpenBook()} />

      <main className="flex-1">
        <SubpageHero
          badge="Verified GCC Enterprise Impact"
          title="Real Transformations."
          titleHighlight="Measurable Outcomes."
          description="Explore in-depth implementation breakdowns of our Oracle Cloud engagements across UAE mega-contracting, KSA healthcare networks, Qatar maritime conglomerates, and Dubai luxury hospitality."
          breadcrumbs={[{ label: "Case Studies" }]}
          ctaText="Schedule Executive Walkthrough"
          onCtaClick={() => handleOpenBook("Executive Case Study Briefing")}
          secondaryCtaText="Explore What We Offer"
          secondaryCtaHref="/what-we-offer"
        />

        {/* Aggregate Stats */}
        <section className="py-10 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-extrabold text-[#081b47]">$5B+</div>
                <div className="text-xs text-slate-600 mt-0.5">Client Revenue Supported</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-[#081b47]">100%</div>
                <div className="text-xs text-slate-600 mt-0.5">Oracle-Focused Practice</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-[#1e4cd6]">Zero</div>
                <div className="text-xs text-slate-600 mt-0.5">Cutover Production Downtime</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-[#081b47]">4</div>
                <div className="text-xs text-slate-600 mt-0.5">GCC Showcase Engagements</div>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Pills */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2 mb-10">
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                    selectedTag === tag
                      ? "bg-[#081b47] text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Case Studies Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredCases.map((cs) => (
                <div
                  key={cs.id}
                  className="rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between bg-white group"
                >
                  {/* Photo / Media Header */}
                  <div className="relative h-64 w-full bg-slate-900 overflow-hidden">
                    <Image
                      src={cs.photo}
                      alt={cs.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-white bg-slate-900/80 px-3 py-1 rounded-full backdrop-blur-md border border-white/20">
                        {cs.location} • {cs.timeline}
                      </span>
                      <span className="text-xs font-bold text-sky-300 bg-[#081b47]/90 px-3 py-1 rounded-full">
                        {cs.shortLabel}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                      <div>
                        <div className="text-[10px] uppercase font-bold tracking-wider text-sky-200">
                          {cs.impactLabel}
                        </div>
                        <div className="text-2xl font-extrabold">{cs.impactStat}</div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/60">
                          <Image
                            src={cs.leadImage}
                            alt={cs.leadName}
                            fill
                            sizes="32px"
                            className="object-cover object-top"
                          />
                        </div>
                        <span className="text-xs font-medium text-white/90">{cs.leadName}</span>
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {cs.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-600"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#1e4cd6] transition-colors leading-snug">
                        {cs.title}
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        {cs.subtitle}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        href={`/case-studies/${cs.slug}`}
                        className="text-xs font-bold text-[#081b47] group-hover:text-[#1e4cd6] flex items-center gap-1.5 transition-colors"
                      >
                        <span>Read Full Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>

                      <button
                        onClick={() => handleOpenBook(`Briefing: ${cs.title}`)}
                        className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 transition-colors"
                      >
                        Walkthrough
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenBookCall={() => handleOpenBook()} />

      <BookCallModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTopic={modalTopic}
      />
    </div>
  );
}
