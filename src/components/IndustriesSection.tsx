"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface IndustriesSectionProps {
  onOpenBookCall: (industryName?: string) => void;
}

interface IndustryItem {
  id: string;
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
    <section id="industries" className="py-24 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Heading Left + Circular Carousel Arrows Right (matching reference) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block bg-blue-50 text-[#1e4cd6] border border-blue-200/70 text-[11px] font-bold tracking-wider uppercase px-3.5 py-1 rounded-full">
              Sectors
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Industries We Elevate.
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Oracle implementation knowledge is necessary but not sufficient — the difference shows up in whether your consultants have actually run operations in your industry. Ours have.
            </p>
          </div>

          {/* Circular Prev / Next Navigation Controls */}
          <div className="flex items-center gap-2.5 self-start sm:self-end shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous industries"
              className="w-10 h-10 rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-[#081b47] hover:text-white hover:border-[#081b47] flex items-center justify-center transition-all duration-200 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next industries"
              className="w-10 h-10 rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-[#081b47] hover:text-white hover:border-[#081b47] flex items-center justify-center transition-all duration-200 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4-Column Tall Portrait Cards Grid (matching "Industries We Transform" & "Why Choose Us" references) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleIndustries.map((ind) => {
            const isActive = ind.id === activeId;

            if (isActive) {
              return (
                <div
                  key={ind.id}
                  onClick={() => onOpenBookCall(`Industry Advisory: ${ind.name}`)}
                  className="group relative rounded-3xl min-h-[380px] p-7 bg-gradient-to-br from-[#1e4cd6] via-[#1339a8] to-[#081b47] text-white shadow-xl shadow-blue-950/20 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  {/* Subtle ambient light */}
                  <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-sky-400/20 blur-2xl pointer-events-none" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-sky-200/90">
                      {ind.num}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/15 text-white border border-white/20">
                      {ind.metric} {ind.metricLabel}
                    </span>
                  </div>

                  <div className="relative z-10 space-y-3 my-auto py-4">
                    <h3 className="text-xl font-extrabold tracking-tight leading-snug">
                      {ind.name}
                    </h3>
                    <p className="text-xs text-blue-100/95 leading-relaxed">
                      {ind.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {ind.oracleModules.map((mod) => (
                        <span
                          key={mod}
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/10 text-sky-100 border border-white/15"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Crisp White Pill CTA Button matching reference */}
                  <div className="relative z-10 pt-2">
                    <span className="inline-flex items-center gap-2.5 bg-white text-[#081b47] font-bold text-xs px-4 py-2.5 rounded-full shadow-md group-hover:bg-sky-50 transition-colors">
                      <span>Explore Sector</span>
                      <span className="w-5 h-5 rounded-full bg-[#1e4cd6] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </span>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={ind.id}
                onClick={() => setActiveId(ind.id)}
                className="group relative rounded-3xl min-h-[380px] overflow-hidden cursor-pointer bg-[#061230] text-white border border-slate-200/20 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Rich Sector Photography */}
                <Image
                  src={ind.bgImage}
                  alt={ind.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover opacity-95 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030919]/85 via-transparent to-[#030919]/45" />

                {/* Top Metric Badge */}
                <div className="relative z-10 p-6 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-slate-300/80">
                    {ind.num}
                  </span>
                  <div className="text-right">
                    <div className="text-lg font-extrabold text-white leading-none">
                      {ind.metric}
                    </div>
                    <div className="text-[10px] text-sky-200/80 mt-0.5">
                      {ind.metricLabel}
                    </div>
                  </div>
                </div>

                {/* Frosted Bottom Glass Bar matching "Why Choose Us" reference */}
                <div className="relative z-10 m-3 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-white tracking-tight truncate">
                      {ind.name}
                    </h3>
                    <p className="text-[11px] text-slate-300 truncate mt-0.5">
                      {ind.subtitle}
                    </p>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-white text-[#081b47] flex items-center justify-center shrink-0 shadow-sm group-hover:bg-sky-100 transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Subtle Carousel Dots Indicator */}
        <div className="flex items-center justify-center gap-2 mt-8">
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
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isCurrent ? "w-7 bg-[#1e4cd6]" : "w-1.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
