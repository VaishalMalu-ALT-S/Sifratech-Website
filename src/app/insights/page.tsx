"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, X } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookCallModal } from "@/components/BookCallModal";
import { SubpageHero } from "@/components/SubpageHero";
import { insightsArticles, InsightArticle } from "@/data/insights";

export default function InsightsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState("Research Advisory Inquiry");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);

  const categories = ["All", "ERP", "HCM", "SCM", "AI", "Compliance"];
  const regions = ["All", "UAE", "KSA", "Qatar", "GCC"];

  const handleOpenBook = (topic?: string) => {
    setModalTopic(topic || "Research Advisory Inquiry");
    setModalOpen(true);
  };

  const filteredArticles = insightsArticles.filter((item) => {
    const matchCat = selectedCategory === "All" || item.category === selectedCategory;
    const matchRegion = selectedRegion === "All" || item.region === selectedRegion;
    return matchCat && matchRegion;
  });

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 flex flex-col font-sans-clean">
      <Navbar onOpenBookCall={() => handleOpenBook()} />

      <main className="flex-1">
        <SubpageHero
          categoryCode="RESEARCH JOURNAL"
          badge="Practitioner Whitepapers"
          title="Insights &amp;"
          titleHighlight="GCC Architecture Field Notes."
          description="Technical blueprints, statutory compliance guides, and practitioner field notes on ZATCA Phase 2, UAE Corporate Tax chart of accounts restructuring, FIDIC cost controls, and Oracle Cloud modernizations."
          breadcrumbs={[{ label: "Insights" }]}
          ctaText="Subscribe to GCC Advisory"
          onCtaClick={() => handleOpenBook("GCC Advisory Subscription")}
          secondaryCtaText="Explore Practices"
          secondaryCtaHref="/what-we-offer"
        />

        {/* Filters Section (Clean Editorial Toolbar) */}
        <section className="py-6 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono tracking-widest text-slate-500 uppercase mr-2">
                Domain:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    selectedCategory === cat
                      ? "bg-[#081b47] text-white"
                      : "bg-[#f8fafc] text-slate-600 border border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono tracking-widest text-slate-500 uppercase mr-2">
                Jurisdiction:
              </span>
              {regions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => setSelectedRegion(reg)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    selectedRegion === reg
                      ? "bg-[#1e4cd6] text-white"
                      : "bg-[#f8fafc] text-slate-600 border border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Articles Grid (Journal Style) */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="border border-slate-300 rounded-sm bg-white hover:border-[#081b47] transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between group shadow-2xs"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-[11px] font-mono border-b border-slate-100 pb-3">
                      <span className="text-[#1e4cd6] font-semibold uppercase">
                        {article.category} // {article.region}
                      </span>
                      <span className="text-slate-400 flex items-center gap-1 font-normal">
                        <Clock className="w-3.5 h-3.5" />
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="font-editorial text-lg sm:text-xl font-medium text-[#081b47] group-hover:text-[#1e4cd6] transition-colors leading-snug">
                      {article.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {article.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {article.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="relative w-8 h-8 rounded-full overflow-hidden border border-slate-200 shrink-0">
                        <Image
                          src={article.author.image}
                          alt={article.author.name}
                          fill
                          sizes="32px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-slate-900 block truncate">
                          {article.author.name}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 block truncate">
                          {article.author.role}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedArticle(article)}
                      className="text-xs font-semibold text-[#081b47] group-hover:text-[#1e4cd6] flex items-center gap-1 shrink-0"
                    >
                      <span>Read Paper</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Article Reading Drawer/Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-9 shadow-2xl border border-slate-200 max-h-[85vh] overflow-y-auto relative animate-in zoom-in-95 duration-200 text-left font-sans-clean"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#1e4cd6]">
                {selectedArticle.category} // {selectedArticle.region} • {selectedArticle.publishDate}
              </span>
              <button
                onClick={() => setSelectedArticle(null)}
                className="p-1 rounded text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#081b47] tracking-tight leading-snug mb-4">
              {selectedArticle.title}
            </h2>

            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-slate-200">
                <Image
                  src={selectedArticle.author.image}
                  alt={selectedArticle.author.name}
                  fill
                  sizes="40px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-900">
                  {selectedArticle.author.name}
                </div>
                <div className="text-[11px] font-mono text-slate-500">
                  {selectedArticle.author.role}
                </div>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
              {selectedArticle.content.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => {
                  setSelectedArticle(null);
                  handleOpenBook(`Consultation on: ${selectedArticle.title}`);
                }}
                className="bg-[#081b47] hover:bg-[#1e4cd6] text-white font-semibold text-xs tracking-wide px-6 py-2.5 rounded-full transition-colors"
              >
                Engage {selectedArticle.author.name}
              </button>
              <button
                onClick={() => setSelectedArticle(null)}
                className="text-xs text-slate-500 hover:text-slate-900 font-mono uppercase"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer onOpenBookCall={() => handleOpenBook()} />

      <BookCallModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTopic={modalTopic}
      />
    </div>
  );
}
