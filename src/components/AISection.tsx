"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface AISectionProps {
  onOpenBookCall: () => void;
}

export function AISection({ onOpenBookCall }: AISectionProps) {
  return (
    <section id="ai-solutions" className="py-20 lg:py-24 bg-white relative overflow-hidden">
      {/* Subtle 090 Architectural Glass Fins Backdrop */}
      <div className="absolute inset-0 pointer-events-none opacity-45">
        <Image
          src="/assets/090/shutterstock_2744858937.jpg"
          alt="Architectural glass backdrop"
          fill
          sizes="100vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/75 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* LEFT: Robotic AI Hand holding glowing AI core strictly matching ref_ai_section.jpg */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-[340px] aspect-[4/5] flex items-center justify-center">
              <Image
                src="/assets/ai/ai-robot-hand.png"
                alt="AI Across Oracle Engagement"
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>

          {/* RIGHT: Copy & CTA strictly matching ref_ai_section.jpg */}
          <div className="lg:col-span-7 space-y-4 max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              AI Across the <br />
              Entire Oracle Engagement
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              We don&apos;t just apply AI inside Oracle — we use it to accelerate discovery, improve project delivery, and unlock Oracle&apos;s latest AI capabilities for our clients.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenBookCall}
                className="bg-[#081b47] hover:bg-[#1e4cd6] text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full transition-all duration-200 shadow-md shadow-blue-950/15 hover:scale-[1.02] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Book a Discovery Call
              </button>
              <Link
                href="/ai-solutions"
                className="bg-white hover:bg-slate-50 text-[#081b47] font-semibold text-xs sm:text-sm px-6 py-3 rounded-full border border-slate-200 transition-colors shadow-xs"
              >
                Explore AI Architecture
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
