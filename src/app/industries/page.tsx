"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, Stethoscope, Flame, Hotel, Anchor, Factory } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookCallModal } from "@/components/BookCallModal";
import { SubpageHero } from "@/components/SubpageHero";
import { industries } from "@/data/industries";

export default function IndustriesOverviewPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState("Industry Advisory Consultation");

  const handleOpenBook = (topic?: string) => {
    setModalTopic(topic || "Industry Advisory Consultation");
    setModalOpen(true);
  };

  const sectorIcons: Record<string, React.ReactNode> = {
    construction: <Building2 className="w-5 h-5 text-white" />,
    healthcare: <Stethoscope className="w-5 h-5 text-white" />,
    "oil-gas": <Flame className="w-5 h-5 text-white" />,
    hospitality: <Hotel className="w-5 h-5 text-white" />,
    marine: <Anchor className="w-5 h-5 text-white" />,
    manufacturing: <Factory className="w-5 h-5 text-white" />,
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenBookCall={() => handleOpenBook()} />

      <main className="flex-1">
        <SubpageHero
          badge="Specialized GCC Practices"
          title="Industries We Elevate."
          titleHighlight="Operational Authority."
          description="Oracle implementation capability is table stakes. The difference lies in whether your delivery architects have run operations in your specific sector across the UAE, KSA, and Qatar. Ours have."
          breadcrumbs={[{ label: "Industries" }]}
          ctaText="Schedule Sector Advisory"
          onCtaClick={() => handleOpenBook("Executive Sector Advisory")}
          secondaryCtaText="Review Case Studies"
          secondaryCtaHref="/case-studies"
        />

        {/* Sectors Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industries.map((ind) => (
                <div
                  key={ind.id}
                  className="group relative rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between bg-white"
                >
                  {/* Photo Header */}
                  <div className="relative h-56 w-full overflow-hidden bg-slate-900">
                    <Image
                      src={ind.bgImage}
                      alt={ind.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="text-xs font-bold text-white/80 tracking-widest">
                        {ind.num}
                      </span>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-900/80 text-white backdrop-blur-md border border-white/20">
                        {ind.metric} {ind.metricLabel}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#1e4cd6]/90 backdrop-blur-md flex items-center justify-center shrink-0">
                        {sectorIcons[ind.id] || <Building2 className="w-5 h-5 text-white" />}
                      </div>
                      <h3 className="text-lg font-bold text-white tracking-tight leading-snug">
                        {ind.name}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        {ind.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {ind.oracleModules.map((m) => (
                          <span
                            key={m}
                            className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-700"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        href={`/industries/${ind.slug}`}
                        className="text-xs font-bold text-[#081b47] group-hover:text-[#1e4cd6] flex items-center gap-1.5 transition-colors"
                      >
                        <span>Sector Blueprints</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>

                      <button
                        onClick={() => handleOpenBook(`Advisory for ${ind.name}`)}
                        className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 transition-colors"
                      >
                        Book Call
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Regional Footprint Banner */}
        <section className="py-16 bg-[#f8fafd] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <span className="text-xs font-bold text-[#1e4cd6] uppercase tracking-wider">
              On-The-Ground Delivery
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Dubai • Riyadh • Doha
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
              Our industry practice directors are stationed locally in the GCC to engage directly with your steering committees and site teams.
            </p>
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
