"use client";

import React, { useState } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronRight, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookCallModal } from "@/components/BookCallModal";
import { SubpageHero } from "@/components/SubpageHero";
import { products, getProductBySlug } from "@/data/products";
import { caseStudies } from "@/data/case-studies";

export default function ProductClient({ slug: propSlug }: { slug?: string }) {
  const params = useParams();
  const slug = propSlug || (params?.slug as string);
  const product = getProductBySlug(slug);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState("");

  if (!product) {
    return notFound();
  }

  const handleOpenBook = (topic?: string) => {
    setModalTopic(topic || `Practice Consultation: ${product.title}`);
    setModalOpen(true);
  };

  const relatedCases = caseStudies.filter((cs) =>
    product.relatedCaseStudies.includes(cs.slug)
  );

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 flex flex-col font-sans-clean">
      <Navbar onOpenBookCall={() => handleOpenBook()} />

      <main className="flex-1">
        <SubpageHero
          categoryCode="PRACTICE BLUEPRINT"
          badge={product.gccCompliance.split("&")[0]}
          title={product.title}
          description={product.heroDescription}
          breadcrumbs={[
            { label: "What We Offer", href: "/what-we-offer" },
            { label: product.title },
          ]}
          ctaText="Schedule Technical Deep-Dive"
          onCtaClick={() => handleOpenBook(`Technical Deep-Dive: ${product.title}`)}
          secondaryCtaText="All Practices"
          secondaryCtaHref="/what-we-offer"
        />

        {/* Factsheet Strip */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 py-6 text-left">
              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Jurisdiction Alignment
                </span>
                <div className="font-editorial text-xl font-medium text-[#081b47] mt-1">
                  GCC Native Compliance
                </div>
                <p className="text-xs text-slate-600 mt-1">{product.gccCompliance}</p>
              </div>

              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Delivery Scope
                </span>
                <div className="font-editorial text-xl font-medium text-[#1e4cd6] mt-1">
                  {product.modules.length} Core Modules
                </div>
                <p className="text-xs text-slate-600 mt-1">Multi-entity enterprise configurations</p>
              </div>

              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Audit Governance
                </span>
                <div className="font-editorial text-xl font-medium text-[#081b47] mt-1">
                  Statutory Signoff
                </div>
                <p className="text-xs text-slate-600 mt-1">IFRS, ZATCA, and UAE FTA audit ready</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Architecture Capabilities */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Key Architectural Features & Deliverables */}
              <div className="lg:col-span-8 space-y-12">
                <div className="space-y-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-slate-500 block">
                    Technical Specifications
                  </span>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#081b47] tracking-tight">
                    Architectural Pillars &amp; Interventions
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    How our regional Oracle delivery teams design this domain for maximum enterprise resilience, audit readiness, and zero data leakage.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {product.keyFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-6 rounded-xl border border-slate-200 bg-[#fbfcfd] space-y-2"
                    >
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#1e4cd6] font-semibold">
                        Pillar 0{idx + 1}
                      </div>
                      <h3 className="font-editorial text-lg font-medium text-[#081b47]">
                        {feat.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        {feat.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Standard Enterprise Deliverables */}
                <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200 bg-white shadow-xs">
                  <div className="bg-slate-50/80 px-5 py-3 text-xs font-mono uppercase tracking-wider text-slate-600 font-semibold">
                    Certified Practice Deliverables
                  </div>
                  {product.deliverables.map((deliv, idx) => (
                    <div key={idx} className="p-4 sm:px-5 flex items-start gap-3 text-xs sm:text-sm text-slate-800">
                      <span className="w-5 h-5 rounded-full bg-slate-100 text-[#081b47] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-snug">{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Sticky Consultation Desk */}
              <div className="lg:col-span-4 space-y-8 sticky top-28">
                <div className="border border-slate-200 rounded-2xl p-6 sm:p-7 bg-[#fbfcfd] shadow-xs space-y-6">
                  <div className="border-b border-slate-200 pb-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block">
                      Compliance Certifications
                    </span>
                    <h3 className="font-editorial text-xl font-medium text-[#081b47] mt-0.5">
                      GCC Governance
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {product.gccCompliance}. Every configuration is audited against sovereign Middle East statutory standards.
                  </p>

                  <div className="space-y-2 border-t border-slate-200/80 pt-4">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">
                      Covered Modules
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.modules.map((m) => (
                        <span
                          key={m}
                          className="text-[11px] font-medium px-2.5 py-1 rounded bg-white border border-slate-200 text-slate-800"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200/80">
                    <button
                      onClick={() => handleOpenBook(`Technical Scoping: ${product.title}`)}
                      className="w-full bg-[#081b47] hover:bg-[#1e4cd6] text-white font-semibold text-xs tracking-wide py-3.5 rounded-full transition-all duration-200 shadow-sm"
                    >
                      Request Architecture Scope
                    </button>
                    <span className="text-[10px] text-slate-500 font-mono text-center block mt-2">
                      NDA-governed executive advisory session
                    </span>
                  </div>
                </div>

                {/* Other Practices Linkage */}
                <div className="border border-slate-200 rounded-2xl p-5 bg-white space-y-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block">
                    Other Practices
                  </span>
                  <div className="space-y-1.5">
                    {Object.values(products)
                      .filter((p) => p.slug !== product.slug)
                      .slice(0, 4)
                      .map((p) => (
                        <Link
                          key={p.slug}
                          href={`/what-we-offer/${p.slug}`}
                          className="group flex items-center justify-between text-xs text-slate-700 hover:text-[#1e4cd6] py-1.5 transition-colors"
                        >
                          <span>{p.title}</span>
                          <ChevronRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                        </Link>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Case Studies Section */}
        {relatedCases.length > 0 && (
          <section className="py-16 bg-[#fafbfc] border-t border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-slate-500 block">
                  Verified Engagements
                </span>
                <h2 className="font-editorial text-2xl font-medium text-[#081b47] mt-1">
                  Related Case Studies
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedCases.map((cs) => (
                  <div
                    key={cs.id}
                    className="p-6 sm:p-7 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#1e4cd6]">
                          Dossier // CS-{cs.num} • {cs.location}
                        </span>
                        <span className="font-editorial text-2xl font-medium text-[#081b47]">
                          {cs.impactStat}
                        </span>
                      </div>
                      <h3 className="font-editorial text-lg font-medium text-[#081b47]">{cs.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">{cs.subtitle}</p>
                    </div>

                    <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-mono text-slate-500">
                        {cs.impactLabel}
                      </span>
                      <Link
                        href={`/case-studies/${cs.slug}`}
                        className="text-xs font-semibold text-[#081b47] hover:text-[#1e4cd6] flex items-center gap-1"
                      >
                        <span>Open Technical Dossier</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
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
