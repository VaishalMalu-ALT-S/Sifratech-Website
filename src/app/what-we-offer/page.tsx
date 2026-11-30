"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookCallModal } from "@/components/BookCallModal";
import { SubpageHero } from "@/components/SubpageHero";
import { products } from "@/data/products";

export default function WhatWeOfferPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState("Oracle Cloud Implementation");

  const productList = Object.values(products);

  const handleOpenBook = (topic: string) => {
    setModalTopic(topic);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 flex flex-col font-sans-clean">
      <Navbar onOpenBookCall={() => handleOpenBook("Oracle Solution Assessment")} />

      <main className="flex-1">
        <SubpageHero
          categoryCode="PRACTICE MATRIX"
          badge="Enterprise Oracle Suite"
          title="Oracle Cloud ERP &amp;"
          titleHighlight="E-Business Suite Practice."
          description="Senior-led Oracle Fusion Cloud and EBS implementations for conglomerates, sovereign entities, and multi-tier operators across UAE, Saudi Arabia, and Qatar."
          breadcrumbs={[{ label: "What We Offer" }]}
          ctaText="Schedule Strategic Briefing"
          onCtaClick={() => handleOpenBook("What We Offer Overview")}
          secondaryCtaText="Explore Case Outcomes"
          secondaryCtaHref="/case-studies"
        />

        {/* Factsheet Ledger Strip */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 py-6 text-left">
              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Mandate 01 // Sovereign Compliance
                </span>
                <div className="font-editorial text-xl font-medium text-[#081b47] mt-1">
                  GCC Native Architecture
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed font-normal">
                  Certified for ZATCA Phase 2 Fatoora XML clearance, UAE FTA 9% Corporate Tax, and MOHRE/GOSI payroll.
                </p>
              </div>

              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Mandate 02 // Operational Continuity
                </span>
                <div className="font-editorial text-xl font-medium text-[#081b47] mt-1">
                  Zero-Downtime Migration
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed font-normal">
                  Battle-tested EBS 12.1/12.2 to Fusion Cloud cutover runbooks proven across 40+ active project sites.
                </p>
              </div>

              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Mandate 03 // Accountability
                </span>
                <div className="font-editorial text-xl font-medium text-[#081b47] mt-1">
                  Senior-Led Delivery
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed font-normal">
                  Principal architects stay on the ground in Dubai, Riyadh, and Doha from initial discovery through go-live.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Practice Portfolio Grid (Clean Architectural Hairline Layout) */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-500 block">
                Practice Portfolio
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#081b47] tracking-tight mt-1">
                Full-Lifecycle Oracle Practices
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 font-normal">
                Select a practice domain to examine architectural blueprints, standard enterprise deliverables, and statutory coverage.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {productList.map((prod, idx) => (
                <div
                  key={prod.id}
                  className="border border-slate-200 rounded-xl p-6 sm:p-7 bg-[#fbfcfd] hover:bg-white hover:border-slate-300 transition-all duration-300 flex flex-col justify-between group shadow-xs"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                        Practice 0{idx + 1}
                      </span>
                      <span className="text-[10px] font-mono text-[#1e4cd6] font-semibold">
                        {prod.gccCompliance.split("&")[0]}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-editorial text-xl font-medium text-[#081b47] group-hover:text-[#1e4cd6] transition-colors">
                        {prod.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed font-normal">
                        {prod.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {prod.modules.map((mod) => (
                        <span
                          key={mod}
                          className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-white text-slate-700 border border-slate-200"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-200/80 flex items-center justify-between">
                    <Link
                      href={`/what-we-offer/${prod.slug}`}
                      className="text-xs font-semibold text-[#081b47] group-hover:text-[#1e4cd6] flex items-center gap-1.5 transition-colors"
                    >
                      <span>Examine Architecture</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <button
                      onClick={() => handleOpenBook(`Walkthrough: ${prod.title}`)}
                      className="text-[11px] font-mono text-slate-500 hover:text-slate-900 transition-colors uppercase"
                    >
                      Scope Review
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Executive Action Banner */}
        <section className="py-16 bg-[#081b47] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <span className="text-xs font-mono tracking-widest uppercase text-sky-300">
              Executive Engagement Desk
            </span>
            <h2 className="font-editorial text-2xl sm:text-4xl font-medium tracking-tight">
              Evaluate your enterprise migration roadmap
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed font-normal">
              Our Dubai and Riyadh solutions architects review legacy EBS customizations, sizing models, and regulatory clearance paths under mutual NDA.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleOpenBook("Executive Architecture Discovery")}
                className="bg-[#1e4cd6] hover:bg-blue-600 text-white font-semibold text-xs tracking-wide px-8 py-3.5 rounded-full transition-all duration-200 shadow-sm"
              >
                Schedule Technical Architecture Review
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenBookCall={() => handleOpenBook("Footer Consultation Request")} />

      <BookCallModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTopic={modalTopic}
      />
    </div>
  );
}
