"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Tag, User, Search, Filter } from "lucide-react";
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
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenBookCall={() => handleOpenBook()} />

      <main className="flex-1">
        <SubpageHero
          badge="Thought Leadership & Research"
          title="Enterprise Insights &"
          titleHighlight="GCC Oracle Architecture."
          description="Technical whitepapers, statutory guides, and practitioner field notes on ZATCA Phase 2, UAE Corporate Tax, FIDIC cost controls, and Oracle Cloud modernizations."
          breadcrumbs={[{ label: "Insights" }]}
          ctaText="Subscribe to GCC Advisory"
          onCtaClick={() => handleOpenBook("GCC Advisory Subscription")}
          secondaryCtaText="Explore What We Offer"
          secondaryCtaHref="/what-we-offer"
        />

        {/* Filters Section */}
        <section className="py-8 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 uppercase mr-2 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Topic:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    selectedCategory === cat
                      ? "bg-[#081b47] text-white"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Region Filter */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 uppercase mr-2">
                Region:
              </span>
              {regions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => setSelectedRegion(reg)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    selectedRegion === reg
                      ? "bg-[#1e4cd6] text-white"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="rounded-3xl border border-slate-200 bg-white hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 p-6 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    {/* Top Meta */}
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="bg-blue-50 text-[#1e4cd6] px-2.5 py-1 rounded-full">
                        {article.category} • {article.region}
                      </span>
                      <span className="text-slate-400 flex items-center gap-1 font-medium">
                        <Clock className="w-3.5 h-3.5" />
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#1e4cd6] transition-colors leading-snug">
                      {article.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {article.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {article.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-50 text-slate-600 border border-slate-200/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Author and Action */}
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
                        <span className="text-xs font-bold text-slate-800 block truncate">
                          {article.author.name}
                        </span>
                        <span className="text-[10px] text-slate-400 block truncate">
                          {article.author.role}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedArticle(article)}
                      className="text-xs font-bold text-[#081b47] group-hover:text-[#1e4cd6] flex items-center gap-1 shrink-0"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Article Detail Reading Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[85vh] overflow-y-auto relative animate-in zoom-in-95 duration-200 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <span className="text-xs font-bold text-[#1e4cd6] bg-blue-50 px-3 py-1 rounded-full">
                {selectedArticle.category} • {selectedArticle.region}
              </span>
              <span className="text-xs text-slate-400">{selectedArticle.readTime}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug mb-4">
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
                <div className="text-xs font-bold text-slate-900">
                  {selectedArticle.author.name}
                </div>
                <div className="text-[11px] text-slate-500">
                  {selectedArticle.author.role} • {selectedArticle.publishDate}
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
                className="bg-[#081b47] hover:bg-[#1e4cd6] text-white font-bold text-xs px-6 py-2.5 rounded-full transition-colors"
              >
                Discuss with {selectedArticle.author.name}
              </button>
              <button
                onClick={() => setSelectedArticle(null)}
                className="text-xs text-slate-500 hover:text-slate-900"
              >
                Close Window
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
