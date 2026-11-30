"use client";

import React, { useState } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookCallModal } from "@/components/BookCallModal";
import { SubpageHero } from "@/components/SubpageHero";
import { industries, getIndustryBySlug } from "@/data/industries";
import { caseStudies } from "@/data/case-studies";

export default function IndustryClient({ slug: propSlug }: { slug?: string }) {
  const params = useParams();
  const slug = propSlug || (params?.slug as string);
  const industry = getIndustryBySlug(slug);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState("");

  if (!industry) {
    return notFound();
  }

  const handleOpenBook = (topic?: string) => {
    setModalTopic(topic || `Industry Advisory: ${industry.name}`);
    setModalOpen(true);
  };

  const relatedCases = caseStudies.filter((cs) =>
    industry.relatedCaseStudies.includes(cs.slug)
  );

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 flex flex-col font-sans-clean">
      <Navbar onOpenBookCall={() => handleOpenBook()} />

      <main className="flex-1">
        <SubpageHero
          categoryCode={`SECTOR BRIEF // ${industry.num}`}
          badge="GCC Enterprise Sector"
          title={industry.name}
          titleHighlight={`• ${industry.metric} ${industry.metricLabel}`}
          description={industry.heroDescription}
          breadcrumbs={[
            { label: "Industries", href: "/industries" },
            { label: industry.name },
          ]}
          ctaText="Schedule Sector Advisory"
          onCtaClick={() => handleOpenBook(`Sector Advisory: ${industry.name}`)}
          secondaryCtaText="All Industries"
          secondaryCtaHref="/industries"
        />

        {/* Factsheet Strip */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 py-6 text-left">
              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Audited Operational Benchmark
                </span>
                <div className="font-editorial text-3xl font-medium text-[#081b47] mt-1">
                  {industry.metric} {industry.metricLabel}
                </div>
                <p className="text-xs text-slate-600 mt-1">Verified post-cutover impact</p>
              </div>

              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Recommended Stack
                </span>
                <div className="font-editorial text-2xl font-medium text-[#1e4cd6] mt-1 truncate">
                  {industry.oracleModules.slice(0, 2).join(" & ")}
                </div>
                <p className="text-xs text-slate-600 mt-1">Enterprise Cloud configurations</p>
              </div>

              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Regional Operating Context
                </span>
                <div className="font-editorial text-2xl font-medium text-[#081b47] mt-1">
                  UAE • KSA • Qatar
                </div>
                <p className="text-xs text-slate-600 mt-1">Sovereign advisory presence</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sector Photography & Key Challenges */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Sector Photography, Challenges & Solutions */}
              <div className="lg:col-span-8 space-y-12">
                {/* Sector Featured Photo Frame */}
                <div className="space-y-3">
                  <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden border border-slate-200/90 shadow-md">
                    <Image
                      src={industry.bgImage}
                      alt={industry.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 850px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex items-baseline justify-between text-white">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-widest text-slate-300 block">
                          Sector Operating Model
                        </span>
                        <h2 className="font-editorial text-2xl font-medium text-white">{industry.subtitle}</h2>
                      </div>
                      <div className="text-right">
                        <div className="font-editorial text-3xl font-medium text-sky-200">
                          {industry.metric}
                        </div>
                        <div className="text-[11px] font-mono text-slate-300 uppercase">{industry.metricLabel}</div>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 font-normal italic">
                    Figure 1.0 — {industry.name} active operational practice across Middle East facilities.
                  </p>
                </div>

                {/* Challenges & Transformation Focus */}
                <div className="space-y-5">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                    <span className="text-xs font-mono tracking-widest uppercase text-slate-500">
                      01 // Critical Operational Friction Points
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#081b47] tracking-tight">
                    Structural Deficiencies We Remediate
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    {industry.challenges.map((c, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-xl border border-slate-200 bg-[#fbfcfd] space-y-1.5"
                      >
                        <span className="text-[10px] font-mono uppercase tracking-wider text-rose-600 font-semibold block">
                          Friction Point 0{idx + 1}
                        </span>
                        <h4 className="font-editorial text-base font-medium text-slate-900">{c.title}</h4>
                        <p className="text-xs text-slate-600 leading-relaxed font-normal">
                          {c.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Statutory Regulatory Frameworks */}
                <div className="space-y-5">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                    <span className="text-xs font-mono tracking-widest uppercase text-slate-500">
                      02 // Sovereign Regulatory Governance
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#081b47] tracking-tight">
                    Statutory Frameworks Engineered Into Architecture
                  </h3>

                  <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200 bg-white shadow-xs">
                    <div className="bg-slate-50/80 px-5 py-3 text-xs font-mono uppercase tracking-wider text-slate-600 font-semibold">
                      Regional Compliance Standards
                    </div>
                    {industry.regulatoryContext.map((reg, idx) => (
                      <div key={idx} className="p-4 sm:px-5 flex items-start gap-3 text-xs sm:text-sm text-slate-800">
                        <span className="w-5 h-5 rounded-full bg-slate-100 text-[#081b47] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-snug">{reg}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Sticky Consultation Desk */}
              <div className="lg:col-span-4 space-y-8 sticky top-28">
                <div className="border border-slate-200 rounded-2xl p-6 sm:p-7 bg-[#fbfcfd] shadow-xs space-y-6">
                  <div className="border-b border-slate-200 pb-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block">
                      Recommended Solution
                    </span>
                    <h3 className="font-editorial text-xl font-medium text-[#081b47] mt-0.5">
                      Oracle Module Blueprint
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    Pre-configured modules architected to deliver the {industry.metric} {industry.metricLabel} operational outcome.
                  </p>

                  <div className="space-y-2 border-t border-slate-200/80 pt-4">
                    {industry.oracleModules.map((m) => (
                      <div
                        key={m}
                        className="p-3 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 flex items-center justify-between"
                      >
                        <span>{m}</span>
                        <Check className="w-3.5 h-3.5 text-blue-600" />
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-200/80">
                    <button
                      onClick={() => handleOpenBook(`Sector Briefing: ${industry.name}`)}
                      className="w-full bg-[#081b47] hover:bg-[#1e4cd6] text-white font-semibold text-xs tracking-wide py-3.5 rounded-full transition-all duration-200 shadow-sm"
                    >
                      Schedule Sector Advisory
                    </button>
                    <span className="text-[10px] text-slate-500 font-mono text-center block mt-2">
                      NDA-governed executive advisory session
                    </span>
                  </div>
                </div>

                {/* Other Sectors Linkage */}
                <div className="border border-slate-200 rounded-2xl p-5 bg-white space-y-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block">
                    Other Sectors
                  </span>
                  <div className="space-y-1.5">
                    {industries
                      .filter((i) => i.slug !== industry.slug)
                      .slice(0, 4)
                      .map((i) => (
                        <Link
                          key={i.slug}
                          href={`/industries/${i.slug}`}
                          className="group flex items-center justify-between text-xs text-slate-700 hover:text-[#1e4cd6] py-1.5 transition-colors"
                        >
                          <span>{i.name}</span>
                          <ChevronRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                        </Link>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Case Studies */}
        {relatedCases.length > 0 && (
          <section className="py-16 bg-[#fafbfc] border-t border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-slate-500 block">
                  Empirical Proof
                </span>
                <h2 className="font-editorial text-2xl font-medium text-[#081b47] mt-1">
                  Related Sector Case Studies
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
