"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface IndustriesSectionProps {
  onOpenBookCall: (industryName?: string) => void;
}

interface IndustryItem {
  id: string;
  slug: string;
  num: string;
  name: string;
  subtitle: string;
  description: string;
  metric: string;
  metricLabel: string;
  bgImage: string;
  oracleModules: string[];
}

export function IndustriesSection({ onOpenBookCall }: IndustriesSectionProps) {
  const industries: IndustryItem[] = [
    {
      id: "construction",
      slug: "construction-engineering",
      num: "01",
      name: "Construction & Engineering",
      subtitle: "Project delivery & cost control",
      description:
        "Unifying WBS budgeting, FIDIC subcontractor claims, retention accounting, and real-time earned value forecasting across GCC mega-projects.",
      metric: "18%",
      metricLabel: "Margin Saved",
      bgImage: "/assets/sectors/construction.jpg",
      oracleModules: ["Oracle PPM", "Procurement", "OTBI"],
    },
    {
      id: "healthcare",
      slug: "healthcare-medical",
      num: "02",
      name: "Healthcare & Medical",
      subtitle: "Clinical & financial operations",
      description:
        "End-to-end hospital network ERP with batch/expiry inventory tracking, insurance claims reconciliation, and DHA/MOHRE compliance.",
      metric: "99.4%",
      metricLabel: "Stock Accuracy",
      bgImage: "/assets/sectors/healthcare.jpg",
      oracleModules: ["Financials", "WMS", "HCM Cloud"],
    },
    {
      id: "oil-gas",
      slug: "oil-gas",
      num: "03",
      name: "Oil & Gas",
      subtitle: "Upstream & supply chain",
      description:
        "Purpose-built Oracle ERP for joint venture accounting, complex MRO asset maintenance, and rugged field supply chain logistics.",
      metric: "42%",
      metricLabel: "Less Downtime",
      bgImage: "/assets/sectors/oil-gas.jpg",
      oracleModules: ["EAM", "JV Accounting", "OIC"],
    },
    {
      id: "hospitality",
      slug: "hospitality",
      num: "04",
      name: "Hospitality",
      subtitle: "Hotels, workforce & finance",
      description:
        "Multi-property ledger consolidation, automated 24/7 POS revenue feeds, and seasonal WPS/GOSI workforce payroll automation.",
      metric: "60%",
      metricLabel: "Faster Close",
      bgImage: "/assets/sectors/hospitality.jpg",
      oracleModules: ["Financials", "HCM", "EPM"],
    },
    {
      id: "marine",
      slug: "marine",
      num: "05",
      name: "Marine",
      subtitle: "Fleet & maritime logistics",
      description:
        "Dry-docking CapEx tracking, bunker & spare-parts procurement, and multi-currency port agency billing on one Oracle Cloud backbone.",
      metric: "30%",
      metricLabel: "Faster Turnaround",
      bgImage: "/assets/sectors/marine.jpg",
      oracleModules: ["Fleet Mgmt", "Procurement", "VBCS"],
    },
    {
      id: "manufacturing",
      slug: "manufacturing",
      num: "06",
      name: "Industrial Manufacturing",
      subtitle: "Production & quality control",
      description:
        "Shop-floor manufacturing execution, BOM variance costing, and quality management directly connected to Oracle Financials.",
      metric: "99.1%",
      metricLabel: "On-Time Delivery",
      bgImage: "/assets/sectors/manufacturing.jpg",
      oracleModules: ["Manufacturing", "Quality", "Planning"],
    },
  ];

  const [activeId, setActiveId] = useState<string>("construction");
  const [startIndex, setStartIndex] = useState<number>(0);

  const visibleCount = 4;
  const maxStart = industries.length - visibleCount;

  const handlePrev = () => {
    const nextStart = startIndex <= 0 ? maxStart : startIndex - 1;
    setStartIndex(nextStart);
    setActiveId(industries[nextStart].id);
  };

  const handleNext = () => {
    const nextStart = startIndex >= maxStart ? 0 : startIndex + 1;
    setStartIndex(nextStart);
    setActiveId(industries[nextStart].id);
  };

  const visibleIndustries = industries.slice(startIndex, startIndex + visibleCount);

  return (
    <section id="industries" className="py-24 lg:py-28 bg-white relative overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Dossier Indicator + Editorial Heading + Carousel Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#081b47]">
              <span className="w-2 h-2 rounded-xs bg-[#081b47]" />
              <span>Industry Practice // Sector Blueprints</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#081b47] tracking-tight leading-[1.15]">
              Industries We Elevate.
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-sans-clean">
              Oracle technical proficiency is a baseline requirement; sovereign operational depth makes the difference. Our practice leads have directed site, clinical, and logistics operations across the GCC.
            </p>
          </div>

          {/* Minimalist Architectural Prev / Next Controls */}
          <div className="flex items-center gap-2 self-start sm:self-end shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous industries"
              className="w-10 h-10 rounded-sm border border-slate-300 bg-white text-slate-700 hover:bg-[#081b47] hover:text-white hover:border-[#081b47] flex items-center justify-center transition-colors shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081b47]"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next industries"
              className="w-10 h-10 rounded-sm border border-slate-300 bg-white text-slate-700 hover:bg-[#081b47] hover:text-white hover:border-[#081b47] flex items-center justify-center transition-colors shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081b47]"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4-Column Tall Portrait Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleIndustries.map((ind) => {
            const isActive = ind.id === activeId;

            return (
              <div
                key={ind.id}
                onClick={() => {
                  setActiveId(ind.id);
                  onOpenBookCall(`Industry Advisory: ${ind.name}`);
                }}
                className={`group relative rounded-sm min-h-[430px] overflow-hidden cursor-pointer text-white border transition-all duration-300 flex flex-col justify-between ${
                  isActive
                    ? "border-[#081b47] shadow-md ring-1 ring-[#081b47]"
                    : "border-slate-300/80 shadow-xs hover:border-slate-400"
                }`}
              >
                {/* Rich Real-World Sector Photography */}
                <Image
                  src={ind.bgImage}
                  alt={ind.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Natural Dark Vignette for High Editorial Contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#051126]/95 via-[#051126]/50 to-[#051126]/30 transition-opacity duration-300" />

                {/* Top Corner: Monospaced Index + Audited Benchmark */}
                <div className="relative z-10 p-5 flex items-center justify-between border-b border-white/10">
                  <span className="text-xs font-mono font-bold tracking-widest text-white/80">
                    SECTOR // {ind.num}
                  </span>
                  <div className="text-right">
                    <span className="inline-block text-[10px] font-mono font-semibold px-2.5 py-1 rounded-xs bg-black/60 border border-white/20 text-white backdrop-blur-xs">
                      {ind.metric} {ind.metricLabel}
                    </span>
                  </div>
                </div>

                {/* Bottom Content: Clean Editorial Sector Summary */}
                <div className="relative z-10 p-5 space-y-3">
                  <div className="space-y-1">
                    <h3 className="font-editorial text-xl font-medium text-white tracking-tight leading-snug group-hover:text-sky-200 transition-colors">
                      {ind.name}
                    </h3>
                    <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed font-sans-clean">
                      {ind.description}
                    </p>
                  </div>

                  {/* Clean Architectural Module Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {ind.oracleModules.map((mod) => (
                      <span
                        key={mod}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-xs bg-white/15 text-slate-200 border border-white/15"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>

                  {/* Clean Text Action Link */}
                  <div className="pt-3 flex items-center justify-between border-t border-white/15">
                    <Link
                      href={`/industries/${ind.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-semibold text-white group-hover:text-sky-300 transition-colors flex items-center gap-1.5 uppercase tracking-wider font-mono"
                    >
                      <span>Explore Sector Practice</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <span className="text-[10px] text-slate-400 font-mono">
                      GCC
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Subtle Progress Bar Indicator */}
        <div className="flex items-center justify-center gap-1.5 mt-8">
          {industries.map((ind, idx) => {
            const isCurrent = ind.id === activeId;
            return (
              <button
                key={ind.id}
                type="button"
                aria-label={`Select ${ind.name}`}
                onClick={() => {
                  setActiveId(ind.id);
                  if (idx < startIndex) setStartIndex(idx);
                  else if (idx >= startIndex + visibleCount) setStartIndex(Math.min(maxStart, idx - visibleCount + 1));
                }}
                className={`h-1 transition-all duration-300 rounded-none ${
                  isCurrent ? "w-8 bg-[#081b47]" : "w-3 bg-slate-200 hover:bg-slate-300"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
