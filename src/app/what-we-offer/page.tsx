"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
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
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenBookCall={() => handleOpenBook("Oracle Solution Assessment")} />

      <main className="flex-1">
        <SubpageHero
          badge="Enterprise Oracle Suite"
          title="Oracle Cloud ERP & E-Business Suite."
          titleHighlight="Engineered for GCC Scale."
          description="From sovereign multi-currency ledgers to ZATCA Phase 2 compliance and mission-critical supply chains, we deliver senior architect-led implementations across UAE, Saudi Arabia, and Qatar."
          breadcrumbs={[{ label: "What We Offer" }]}
          ctaText="Book Strategic Briefing"
          onCtaClick={() => handleOpenBook("What We Offer Overview")}
          secondaryCtaText="Explore Case Studies"
          secondaryCtaHref="/case-studies"
        />

        {/* Value Proposition Pills */}
        <section className="py-12 bg-slate-50/70 border-b border-slate-200/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1e4cd6] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">GCC Native Compliance</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Pre-configured ZATCA Phase 2 Fatoora XML, UAE FTA 9% Corporate Tax, and automated WPS payroll.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1e4cd6] flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Zero-Downtime Migration</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Battle-tested EBS 12.1/12.2 to Fusion Cloud cutover runbooks proven across 40+ active sites.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1e4cd6] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Senior-Led Accountability</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Principal architects stay on the ground in Dubai, Riyadh, and Doha from design through go-live.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Modules Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold text-[#1e4cd6] uppercase tracking-wider">
                Full-Lifecycle Offerings
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                Explore Our Oracle Practices
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Click any practice area to review architecture details, standard deliverables, and regulatory frameworks.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {productList.map((prod) => (
                <div
                  key={prod.id}
                  className="rounded-3xl p-6 bg-white border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-xl hover:shadow-blue-950/5 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold">
                      <span>{prod.gccCompliance}</span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#1e4cd6] transition-colors">
                        {prod.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        {prod.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {prod.modules.slice(0, 4).map((mod) => (
                        <span
                          key={mod}
                          className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-50 text-slate-600 border border-slate-200/60"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={`/what-we-offer/${prod.slug}`}
                      className="text-xs font-bold text-[#081b47] group-hover:text-[#1e4cd6] flex items-center gap-1.5 transition-colors"
                    >
                      <span>Explore Architecture</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <button
                      onClick={() => handleOpenBook(`Walkthrough: ${prod.title}`)}
                      className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 transition-colors"
                    >
                      Request Scope
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Banner */}
        <section className="py-16 bg-[#081b47] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Ready to scope your Oracle Cloud transformation?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
              Our Dubai and Riyadh solutions architects review existing architectures, cutover risks, and regulatory requirements with no obligation.
            </p>
            <div>
              <button
                onClick={() => handleOpenBook("Executive Architecture Discovery")}
                className="bg-[#1e4cd6] hover:bg-blue-600 text-white font-bold text-xs sm:text-sm px-8 py-3.5 rounded-full transition-all duration-200 shadow-lg shadow-blue-900/30"
              >
                Schedule Architecture Review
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
