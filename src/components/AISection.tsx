"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface AISectionProps {
  onOpenBookCall: () => void;
}

export function AISection({ onOpenBookCall }: AISectionProps) {
  const pillars = [
    {
      num: "01",
      title: "Autonomous Reconciliation",
      desc: "Instant matching of subledger variances, bank feeds, and intercompany balances.",
    },
    {
      num: "02",
      title: "Regulatory XML Auditing",
      desc: "Pre-submission semantic validation for ZATCA Phase 2 and UAE Corporate Tax.",
    },
    {
      num: "03",
      title: "Predictive Field Supply Chain",
      desc: "Real-time stock anomaly detection and automated reorder triggers across regional hubs.",
    },
  ];

  return (
    <section id="ai-solutions" className="py-24 lg:py-28 bg-[#fbfcfd] relative overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT 6 COLS: Architectural Enterprise Intelligence Schematic */}
          <div className="lg:col-span-6 space-y-4">
            <div className="border border-slate-300 rounded-sm bg-white p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#081b47]">
                  <span className="w-2 h-2 rounded-xs bg-[#081b47]" />
                  <span>Architecture // OCI Generative AI</span>
                </div>
                <span className="text-[10px] font-mono text-slate-500 uppercase">
                  Enterprise-Grade
                </span>
              </div>

              <div className="space-y-4">
                {pillars.map((p) => (
                  <div
                    key={p.num}
                    className="p-4 rounded-xs border border-slate-200 bg-[#f8f9fb] flex items-start gap-3.5 hover:border-slate-400 transition-colors"
                  >
                    <span className="font-mono text-xs font-bold text-[#081b47] shrink-0 mt-0.5">
                      {p.num}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#081b47] uppercase font-mono tracking-wider">
                        {p.title}
                      </div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed font-sans-clean">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs font-mono text-slate-500">
                <span>Native Oracle Fusion AI Rails</span>
                <span className="text-[#081b47] font-semibold">Zero Hallucination Tolerance</span>
              </div>
            </div>
          </div>

          {/* RIGHT 6 COLS: Editorial Copy & Executive CTAs */}
          <div className="lg:col-span-6 space-y-6 max-w-xl">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#081b47]">
                <span className="w-2 h-2 rounded-xs bg-[#081b47]" />
                <span>Enterprise Intelligence</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#081b47] tracking-tight leading-[1.15]">
                AI Across the Entire Oracle Lifecycle.
              </h2>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed font-sans-clean">
              We reject cosmetic AI toys. We architect targeted machine intelligence directly into Oracle Fusion Cloud workflows—accelerating implementation discovery by 40%, automating high-volume financial reconciliations, and enforcing sovereign data residency across GCC jurisdictions.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenBookCall}
                className="bg-[#081b47] hover:bg-[#0c245e] text-white font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-sm transition-colors shadow-xs"
              >
                Book Executive Briefing
              </button>
              <Link
                href="/ai-solutions"
                className="bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs uppercase tracking-wider px-5 py-3.5 rounded-sm border border-slate-300 transition-colors shadow-2xs inline-flex items-center gap-2"
              >
                <span>Explore AI Practice</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
