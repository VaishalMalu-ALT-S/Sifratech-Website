"use client";

import React from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

interface CtaBannerProps {
  onOpenBookCall: () => void;
}

export function CtaBanner({ onOpenBookCall }: CtaBannerProps) {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#eef4ff] border border-blue-200/70 shadow-sm p-8 sm:p-12 lg:p-14">
          {/* 090 Soft Frosted Glass Ribbons Backdrop */}
          <Image
            src="/assets/090/shutterstock_2383785075.jpg"
            alt="Enterprise Glass Backdrop"
            fill
            sizes="100vw"
            className="object-cover opacity-50 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#eef4ff]/90 via-[#f4f8ff]/65 to-transparent pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Ready to architect <br className="hidden sm:block" />
                your enterprise future ?
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 max-w-lg font-normal leading-relaxed">
                Book a technical discovery session with our Oracle specialists to discuss your implementation or upgrade strategy.
              </p>

              <div className="pt-2">
                <button
                  onClick={onOpenBookCall}
                  className="bg-[#081b47] hover:bg-[#1e4cd6] text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full transition-all duration-200 flex items-center gap-2 group shadow-md shadow-blue-950/15 hover:scale-[1.02] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <span>Book a Discovery Call</span>
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              </div>
            </div>

            {/* Right Graphic: 3D Cylinder with Circular Arrows */}
            <div className="lg:col-span-4 flex items-center justify-center">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56">
                <Image
                  src="/assets/cta/cylinder-arrows.png"
                  alt="Enterprise Architecture 3D Cylinder"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
