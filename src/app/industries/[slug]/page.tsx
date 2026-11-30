"use client";

import React, { useState } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Building2,
  ChevronRight,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookCallModal } from "@/components/BookCallModal";
import { SubpageHero } from "@/components/SubpageHero";
import { industries, getIndustryBySlug } from "@/data/industries";
import { caseStudies } from "@/data/case-studies";

export default function IndustryDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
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
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenBookCall={() => handleOpenBook()} />

      <main className="flex-1">
        <SubpageHero
          badge={`Sector Practice 0${industry.num}`}
          title={industry.name}
          titleHighlight={`• ${industry.metric} ${industry.metricLabel}`}
          description={industry.heroDescription}
          breadcrumbs={[
            { label: "Industries", href: "/industries" },
            { label: industry.name },
          ]}
          ctaText="Schedule Industry Advisory"
          onCtaClick={() => handleOpenBook(`Advisory: ${industry.name}`)}
          secondaryCtaText="All Industries"
          secondaryCtaHref="/industries"
        />

        {/* Sector Photography & Key Challenges */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: Sector Challenges & Solutions */}
              <div className="lg:col-span-8 space-y-10">
                {/* Sector Featured Photo Frame */}
                <div className="relative h-72 sm:h-96 w-full rounded-3xl overflow-hidden shadow-xl border border-slate-200">
                  <Image
                    src={industry.bgImage}
                    alt={industry.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 800px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                    <div>
                      <span className="text-xs uppercase tracking-widest text-white/80 font-semibold">
                        GCC Operating Model
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold">{industry.subtitle}</h2>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl sm:text-3xl font-extrabold text-sky-300">
                        {industry.metric}
                      </div>
                      <div className="text-xs text-white/80">{industry.metricLabel}</div>
                    </div>
                  </div>
                </div>

                {/* Challenges & Transformation Focus */}
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-bold text-[#1e4cd6] uppercase tracking-wider">
                      Operational Pain Points
                    </span>
                    <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                      Critical Industry Friction Points We Resolve
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                    {industry.challenges.map((c, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5"
                      >
                        <div className="flex items-center gap-2 text-rose-600">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <h4 className="text-xs font-bold text-slate-900">{c.title}</h4>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed font-normal">
                          {c.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Statutory Regulatory Frameworks */}
                <div className="p-8 rounded-3xl bg-[#f8fafd] border border-blue-100 space-y-4">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#1e4cd6]" />
                    <h3 className="text-base font-bold text-slate-900">
                      Regional Regulatory &amp; Compliance Standards
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {industry.regulatoryContext.map((reg, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{reg}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Sticky Sidebar with Oracle Module Stack */}
              <div className="lg:col-span-4 space-y-6">
                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-lg shadow-blue-950/5 space-y-5">
                  <h3 className="text-base font-bold text-slate-900">
                    Recommended Oracle Stack
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    Modules specifically architected to deliver the {industry.metric} {industry.metricLabel} operational outcome.
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    {industry.oracleModules.map((m) => (
                      <div
                        key={m}
                        className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-800 flex items-center justify-between"
                      >
                        <span>{m}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                      </div>
                    ))}
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => handleOpenBook(`Sector Workshop: ${industry.name}`)}
                      className="w-full bg-[#081b47] hover:bg-[#1e4cd6] text-white font-bold text-xs py-3.5 rounded-full transition-colors shadow-md shadow-blue-950/15"
                    >
                      Book Sector Solutioning Call
                    </button>
                  </div>
                </div>

                {/* Other Industries Navigation */}
                <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Other Sectors
                  </h4>
                  <div className="space-y-2">
                    {industries
                      .filter((i) => i.slug !== industry.slug)
                      .slice(0, 4)
                      .map((i) => (
                        <Link
                          key={i.slug}
                          href={`/industries/${i.slug}`}
                          className="group flex items-center justify-between text-xs text-slate-600 hover:text-[#1e4cd6] transition-colors py-1"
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
          <section className="py-16 bg-[#f8fafd] border-t border-slate-200/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-8">
                <span className="text-xs font-bold text-[#1e4cd6] uppercase tracking-wider">
                  Transformation Evidence
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                  Related Sector Case Studies
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedCases.map((cs) => (
                  <div
                    key={cs.id}
                    className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between"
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
