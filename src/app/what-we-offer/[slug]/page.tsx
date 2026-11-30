"use client";

import React, { useState } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  FileText,
  Workflow,
  ChevronRight,
  Layers,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookCallModal } from "@/components/BookCallModal";
import { SubpageHero } from "@/components/SubpageHero";
import { products, getProductBySlug } from "@/data/products";
import { caseStudies } from "@/data/case-studies";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const product = getProductBySlug(slug);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState("");

  if (!product) {
    return notFound();
  }

  const handleOpenBook = (topic?: string) => {
    setModalTopic(topic || `Module Consultation: ${product.title}`);
    setModalOpen(true);
  };

  // Find related case studies
  const relatedCases = caseStudies.filter((cs) =>
    product.relatedCaseStudies.includes(cs.slug)
  );

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenBookCall={() => handleOpenBook()} />

      <main className="flex-1">
        <SubpageHero
          badge={product.gccCompliance}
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

        {/* Core Architecture Capabilities */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: Key Architectural Features */}
              <div className="lg:col-span-8 space-y-10">
                <div>
                  <span className="text-xs font-bold text-[#1e4cd6] uppercase tracking-wider">
                    Architecture & Capabilities
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                    Enterprise Technical Pillars
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    How our GCC Oracle implementation team structures this domain for scalability, auditability, and sovereign compliance.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {product.keyFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/90 hover:border-blue-300 transition-colors space-y-2"
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#1e4cd6] flex items-center justify-center">
                        <Workflow className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 pt-1">
                        {feat.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        {feat.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Standard Deliverables */}
                <div className="p-8 rounded-3xl bg-[#f8fafd] border border-blue-100 space-y-4">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-[#1e4cd6]" />
                    <h3 className="text-base font-bold text-slate-900">
                      Standard Practice Deliverables
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {product.deliverables.map((deliv, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Sticky Sidebar with GCC Compliance & Action Card */}
              <div className="lg:col-span-4 space-y-6">
                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-lg shadow-blue-950/5 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#1e4cd6] text-[11px] font-bold">
                    <ShieldCheck className="w-4 h-4" />
                    <span>GCC Regulatory Focus</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">
                    Built for Regional Compliance
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {product.gccCompliance}. Every workflow and automated rule is certified against regional statutory mandates.
                  </p>

                  <div className="pt-2 border-t border-slate-100 space-y-2">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                      Covered Modules
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.modules.map((m) => (
                        <span
                          key={m}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => handleOpenBook(`Discovery Call: ${product.title}`)}
                      className="w-full bg-[#081b47] hover:bg-[#1e4cd6] text-white font-bold text-xs py-3.5 rounded-full transition-colors shadow-md shadow-blue-950/15"
                    >
                      Book Technical Walkthrough
                    </button>
                  </div>
                </div>

                {/* Quick Link to other practices */}
                <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Other Practices
                  </h4>
                  <div className="space-y-2">
                    {Object.values(products)
                      .filter((p) => p.slug !== product.slug)
                      .slice(0, 4)
                      .map((p) => (
                        <Link
                          key={p.slug}
                          href={`/what-we-offer/${p.slug}`}
                          className="group flex items-center justify-between text-xs text-slate-600 hover:text-[#1e4cd6] transition-colors py-1"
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
          <section className="py-16 bg-[#f8fafd] border-t border-slate-200/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-8">
                <span className="text-xs font-bold text-[#1e4cd6] uppercase tracking-wider">
                  Proven Engagements
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                  Related Case Studies
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedCases.map((cs) => (
                  <div
                    key={cs.id}
                    className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#1e4cd6] bg-blue-50 px-2.5 py-0.5 rounded-full">
                          {cs.location} • {cs.timeline}
                        </span>
                        <span className="text-lg font-extrabold text-[#081b47]">
                          {cs.impactStat}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{cs.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{cs.subtitle}</p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-medium">
                        {cs.impactLabel}
                      </span>
                      <Link
                        href={`/case-studies/${cs.slug}`}
                        className="text-xs font-bold text-[#081b47] hover:text-[#1e4cd6] flex items-center gap-1"
                      >
                        <span>View Engagement</span>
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
