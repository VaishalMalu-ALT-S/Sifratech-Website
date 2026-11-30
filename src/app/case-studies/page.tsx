"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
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
    setModalTopic(topic || "Executive Case Study Briefing");
    setModalOpen(true);
  };

  const tags = ["All", "Oracle PPM", "ZATCA Phase 2", "Oracle OIC", "Oracle HCM Cloud"];

  const filteredCases = selectedTag === "All"
    ? caseStudies
    : caseStudies.filter((cs) => cs.tags.includes(selectedTag));

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 flex flex-col font-sans-clean">
      <Navbar onOpenBookCall={() => handleOpenBook()} />

      <main className="flex-1">
        <SubpageHero
          categoryCode="PORTFOLIO ARCHIVE"
          badge="Verified GCC Engagements"
          title="Case Studies &amp;"
          titleHighlight="Verified Outcomes."
          description="Detailed technical records of enterprise Oracle transformations delivered across Tier-1 contractors in the UAE, private hospital networks in Saudi Arabia, maritime conglomerates in Qatar, and luxury hospitality portfolios in Dubai."
          breadcrumbs={[{ label: "Case Studies" }]}
          ctaText="Schedule Executive Walkthrough"
          onCtaClick={() => handleOpenBook("Executive Case Study Briefing")}
          secondaryCtaText="Explore Practices"
          secondaryCtaHref="/what-we-offer"
        />

        {/* Factsheet Ledger Strip */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 py-6 text-left">
              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Cumulative Client Revenue
                </span>
                <div className="font-editorial text-3xl sm:text-4xl text-[#081b47] mt-1 font-medium">
                  $5B+
                </div>
                <p className="text-xs text-slate-600 mt-1">Multi-entity GCC finance</p>
              </div>

              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Delivery Practice Focus
                </span>
                <div className="font-editorial text-3xl sm:text-4xl text-[#1e4cd6] mt-1 font-medium">
                  100%
                </div>
                <p className="text-xs text-slate-600 mt-1">Dedicated Oracle architects</p>
              </div>

              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Cutover Track Record
                </span>
                <div className="font-editorial text-3xl sm:text-4xl text-[#081b47] mt-1 font-medium">
                  Zero
                </div>
                <p className="text-xs text-slate-600 mt-1">Production downtime</p>
              </div>

              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Regional Jurisdiction Hubs
                </span>
                <div className="font-editorial text-2xl sm:text-3xl text-[#081b47] mt-1 font-medium">
                  UAE • KSA • Qatar
                </div>
                <p className="text-xs text-slate-600 mt-1">Dubai • Riyadh • Doha</p>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Navigation */}
        <section className="py-8 bg-[#fafbfc] border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono tracking-wider text-slate-500 uppercase mr-2">
                Filter Practice:
              </span>
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3.5 py-1.5 rounded-xs text-xs font-mono uppercase tracking-wider transition-colors ${
                    selectedTag === tag
                      ? "bg-[#081b47] text-white font-semibold"
                      : "bg-white text-slate-600 border border-slate-300 hover:border-slate-400"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
              Showing {filteredCases.length} verified dossiers
            </span>
          </div>
        </section>

        {/* Dossiers Grid */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredCases.map((cs) => (
                <article
                  key={cs.id}
                  className="border border-slate-300 rounded-sm overflow-hidden bg-white hover:border-[#081b47] transition-all duration-300 flex flex-col justify-between group shadow-2xs"
                >
                  {/* Photo Header */}
                  <div className="relative h-64 w-full bg-slate-900 overflow-hidden">
                    <Image
                      src={cs.photo}
                      alt={cs.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 650px"
                      className="object-cover transition-transform duration-700 group-hover:scale-102"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="text-[11px] font-mono tracking-wider uppercase text-white bg-black/60 px-3 py-1 rounded backdrop-blur-md border border-white/15">
                        Dossier // CS-{cs.num} • {cs.location}
                      </span>
                      <span className="text-xs font-mono text-sky-200 font-semibold">
                        {cs.timeline}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-baseline justify-between text-white">
                      <div>
                        <span className="text-[10px] font-mono tracking-wider uppercase text-slate-300 block">
                          Verified Outcome
                        </span>
                        <div className="font-editorial text-3xl font-medium text-white">
                          {cs.impactStat}
                        </div>
                        <span className="text-xs text-slate-200">{cs.impactLabel}</span>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] font-mono tracking-wider uppercase text-slate-300 block">
                          Lead Principal
                        </span>
                        <span className="text-xs font-semibold text-white">{cs.leadName}</span>
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1.5">
                        {cs.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <h3 className="font-editorial text-xl font-medium text-[#081b47] group-hover:text-[#1e4cd6] transition-colors leading-snug">
                        {cs.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                        {cs.subtitle}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        href={`/case-studies/${cs.slug}`}
                        className="text-xs font-semibold text-[#081b47] group-hover:text-[#1e4cd6] flex items-center gap-1.5 transition-colors"
                      >
                        <span>Open Technical Dossier</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>

                      <button
                        onClick={() => handleOpenBook(`Briefing: ${cs.title}`)}
                        className="text-[11px] font-mono text-slate-500 hover:text-slate-900 transition-colors uppercase"
                      >
                        Request Walkthrough
                      </button>
                    </div>
                  </div>
                </article>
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
