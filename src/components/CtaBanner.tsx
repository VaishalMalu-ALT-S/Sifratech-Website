"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Clock, MapPin } from "lucide-react";

interface CtaBannerProps {
  onOpenBookCall: () => void;
}

export function CtaBanner({ onOpenBookCall }: CtaBannerProps) {
  return (
    <section className="py-20 bg-white relative overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-sm overflow-hidden bg-[#081b47] text-white border border-slate-800 p-8 sm:p-12 lg:p-14 shadow-md">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-300">
                <span className="w-2 h-2 rounded-xs bg-sky-400" />
                <span>Executive Engagement Desk // GCC</span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-white tracking-tight leading-[1.15]">
                Ready to architect your enterprise transformation?
              </h2>

              <p className="text-sm text-slate-300 max-w-xl font-sans-clean leading-relaxed">
                Connect directly with our Principal Architects in Dubai, Riyadh, or Doha for an initial architecture audit, migration feasibility review, or ZATCA/WPS compliance scoping.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={onOpenBookCall}
                  className="bg-white hover:bg-slate-100 text-[#081b47] font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-sm transition-colors shadow-xs inline-flex items-center gap-2.5"
                >
                  <span>Book Executive Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-mono text-slate-400">
                  NDA-governed • Direct Partner consultation
                </span>
              </div>
            </div>

            {/* Right Information Ledger */}
            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-10 space-y-4 font-mono text-xs text-slate-300">
              <div className="space-y-1">
                <div className="text-white font-semibold uppercase tracking-wider">
                  Regional Desks
                </div>
                <div className="text-slate-400 text-[11px] leading-relaxed">
                  Dubai Internet City, Building 14 <br />
                  King Fahd Road, Riyadh <br />
                  West Bay Financial District, Doha
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-1">
                <div className="text-white font-semibold uppercase tracking-wider">
                  Engagement Protocol
                </div>
                <div className="text-slate-400 text-[11px]">
                  Response within 4 business hours <br />
                  Direct principal architect alignment
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
