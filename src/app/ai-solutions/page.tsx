"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BrainCircuit,
  Cpu,
  Bot,
  FileSearch,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookCallModal } from "@/components/BookCallModal";
import { SubpageHero } from "@/components/SubpageHero";

export default function AISolutionsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState("Enterprise AI Strategy");

  const handleOpenBook = (topic?: string) => {
    setModalTopic(topic || "Enterprise AI Strategy Session");
    setModalOpen(true);
  };

  const aiPillars = [
    {
      icon: <BrainCircuit className="w-6 h-6 text-blue-600" />,
      title: "AI-Assisted Discovery & Delivery",
      subtitle: "Accelerate cutover & automate schema audits",
      desc: "We employ proprietary AI extractors to audit legacy EBS PL/SQL customizations, identify redundant extensions, and generate automated mapping schemas for Oracle Fusion Cloud cutovers 40% faster.",
      bullets: ["Automated custom code inventory", "Schema mapping validation", "Zero-drift data reconciliation"],
    },
    {
      icon: <Bot className="w-6 h-6 text-blue-600" />,
      title: "Oracle Fusion Generative AI",
      subtitle: "Embedded enterprise LLM workflows",
      desc: "Implement Oracle's native generative AI capabilities across HCM job descriptions, executive candidate summarization, procurement requisition authoring, and customer service ticket summarization.",
      bullets: ["OCI Generative AI service integration", "Context-aware executive summarization", "Strict enterprise data sovereignty"],
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-blue-600" />,
      title: "Predictive Demand Forecasting",
      subtitle: "Supply chain & logistics algorithms",
      desc: "Machine learning models trained on GCC seasonal buying patterns, Ramadan spikes, and regional port congestions to optimize procurement lead times and prevent bonded warehouse stock-outs.",
      bullets: ["Dynamic safety stock auto-tuning", "Cross-border transit time models", "Procurement price fluctuation forecasts"],
    },
    {
      icon: <FileSearch className="w-6 h-6 text-blue-600" />,
      title: "Intelligent Document Processing (IDP)",
      subtitle: "ZATCA XML, shipping manifests & bills of lading",
      desc: "Computer vision and NLP engines that ingest multi-language Arabic/English invoices, customs declarations, and subcontractor IPC claims directly into Oracle AP with three-way matching.",
      bullets: ["Bilingual Arabic OCR", "Automated 3-way match validation", "Direct OIC API ingestion"],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenBookCall={() => handleOpenBook()} />

      <main className="flex-1">
        <SubpageHero
          badge="Autonomous Enterprise Delivery"
          title="AI Across the Entire"
          titleHighlight="Oracle Engagement."
          description="We do not just deploy Oracle Cloud — we integrate machine learning and generative AI into discovery, data migration, statutory document clearance, and daily C-level decision-making."
          breadcrumbs={[{ label: "AI Solutions" }]}
          ctaText="Schedule AI Strategy Briefing"
          onCtaClick={() => handleOpenBook("Enterprise AI Consultation")}
          secondaryCtaText="Explore Case Studies"
          secondaryCtaHref="/case-studies"
        />

        {/* Visual AI Showcase Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-sm aspect-square">
                  <Image
                    src="/assets/ai/ai-robot-hand.png"
                    alt="AI Robotics Core"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-bold text-[#1e4cd6] uppercase tracking-wider">
                  The SIFRA TECH Difference
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Pragmatic AI for GCC Enterprises. Zero Hype.
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Too many AI initiatives remain trapped in proof-of-concept limbo. We engineer AI capabilities that plug directly into your production Oracle ERP, Supply Chain, and HR pipelines — delivering tangible dollar savings, reduced cycle times, and automated statutory compliance.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                    <span className="font-bold text-[#081b47] block text-base">40% Faster</span>
                    <span className="text-slate-500">Discovery &amp; Migration Scoping</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                    <span className="font-bold text-[#1e4cd6] block text-base">99.4% Accuracy</span>
                    <span className="text-slate-500">Bilingual Document Extraction</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                    <span className="font-bold text-[#081b47] block text-base">Zero Data Leakage</span>
                    <span className="text-slate-500">Sovereign GCC Private Cloud</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 AI Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {aiPillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
                      {pillar.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{pillar.title}</h3>
                      <p className="text-xs font-semibold text-[#1e4cd6] mt-0.5">{pillar.subtitle}</p>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-2">
                    {pillar.bullets.map((b, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AI Discovery Callout */}
        <section className="py-16 bg-[#081b47] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Evaluate AI for your Oracle ERP footprint
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
              Book a 30-minute AI readiness assessment with our enterprise architects in Dubai, Riyadh, and Doha.
            </p>
            <div>
              <button
                onClick={() => handleOpenBook("Enterprise AI Assessment")}
                className="bg-[#1e4cd6] hover:bg-blue-600 text-white font-bold text-xs sm:text-sm px-8 py-3.5 rounded-full transition-all duration-200 shadow-lg shadow-blue-900/30"
              >
                Schedule AI Readiness Session
              </button>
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
