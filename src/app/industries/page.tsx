"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookCallModal } from "@/components/BookCallModal";
import { SubpageHero } from "@/components/SubpageHero";
import { industries } from "@/data/industries";

export default function IndustriesOverviewPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState("Industry Advisory Consultation");

  const handleOpenBook = (topic?: string) => {
    setModalTopic(topic || "Executive Sector Advisory");
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 flex flex-col font-sans-clean">
      <Navbar onOpenBookCall={() => handleOpenBook()} />

      <main className="flex-1">
        <SubpageHero
          categoryCode="SECTOR PRACTICES"
          badge="Specialized GCC Practices"
          title="Industries We Elevate."
          titleHighlight="Operational Authority."
          description="Oracle implementation knowledge is necessary but not sufficient. The decisive advantage is whether your advisory team has actively led operations in your specific industry across UAE, Saudi Arabia, and Qatar. Ours have."
          breadcrumbs={[{ label: "Industries" }]}
          ctaText="Schedule Sector Advisory"
          onCtaClick={() => handleOpenBook("Executive Sector Advisory")}
          secondaryCtaText="Review Case Dossiers"
          secondaryCtaHref="/case-studies"
        />

        {/* Factsheet Ledger Strip */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 py-6 text-left">
              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Core GCC Sectors
                </span>
                <div className="font-editorial text-3xl sm:text-4xl text-[#081b47] mt-1 font-medium">
                  6
                </div>
                <p className="text-xs text-slate-600 mt-1">Dedicated industry practices</p>
              </div>

              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  On-The-Ground Hubs
                </span>
                <div className="font-editorial text-3xl sm:text-4xl text-[#1e4cd6] mt-1 font-medium">
                  3
                </div>
                <p className="text-xs text-slate-600 mt-1">Dubai • Riyadh • Doha</p>
              </div>

              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Average Margin Saved
                </span>
                <div className="font-editorial text-3xl sm:text-4xl text-[#081b47] mt-1 font-medium">
                  18% - 42%
                </div>
                <p className="text-xs text-slate-600 mt-1">Verified operational impact</p>
              </div>

              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Statutory Alignment
                </span>
                <div className="font-editorial text-2xl sm:text-3xl text-[#081b47] mt-1 font-medium">
                  100%
                </div>
                <p className="text-xs text-slate-600 mt-1">MOHRE, ZATCA, FTA &amp; FIDIC</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sectors Grid */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industries.map((ind) => (
                <article
                  key={ind.id}
                  className="border border-slate-300 rounded-sm overflow-hidden bg-white hover:border-[#081b47] transition-all duration-300 flex flex-col justify-between group shadow-2xs"
                >
                  {/* Photo Header */}
                  <div className="relative h-56 w-full overflow-hidden bg-slate-900">
                    <Image
                      src={ind.bgImage}
                      alt={ind.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 450px"
                      className="object-cover transition-transform duration-700 group-hover:scale-102"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="text-[11px] font-mono tracking-wider uppercase text-white bg-black/60 px-3 py-1 rounded backdrop-blur-md border border-white/15">
                        Sector // {ind.num}
                      </span>
                      <span className="text-xs font-mono text-sky-200 font-semibold">
                        {ind.metric} {ind.metricLabel}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="font-editorial text-xl font-medium text-white leading-snug">
                        {ind.name}
                      </h3>
                      <p className="text-xs font-mono text-slate-300 mt-0.5">{ind.subtitle}</p>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                        {ind.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {ind.oracleModules.map((m) => (
                          <span
                            key={m}
                            className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        href={`/industries/${ind.slug}`}
                        className="text-xs font-semibold text-[#081b47] group-hover:text-[#1e4cd6] flex items-center gap-1.5 transition-colors"
                      >
                        <span>Open Sector Brief</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>

                      <button
                        onClick={() => handleOpenBook(`Advisory for ${ind.name}`)}
                        className="text-[11px] font-mono text-slate-500 hover:text-slate-900 transition-colors uppercase"
                      >
                        Request Scope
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
