"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface SubpageHeroProps {
  badge: string;
  title: string;
  titleHighlight?: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  ctaText?: string;
  onCtaClick?: () => void;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}

export function SubpageHero({
  badge,
  title,
  titleHighlight,
  description,
  breadcrumbs,
  ctaText = "Schedule Strategic Briefing",
  onCtaClick,
  secondaryCtaText,
  secondaryCtaHref,
}: SubpageHeroProps) {
  return (
    <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-20 bg-gradient-to-b from-[#f3f7fe] via-white to-white border-b border-slate-200/80 overflow-hidden">
      {/* Ambient background blur circles */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-blue-100/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-slate-100/60 blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-[#081b47] transition-colors">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-[#081b47] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-semibold text-slate-800">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Hero Content */}
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 text-[#1e4cd6] border border-blue-200/80 text-[11px] font-bold uppercase tracking-wider shadow-xs">
            <span>{badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
            {title}{" "}
            {titleHighlight && (
              <span className="text-[#1e4cd6] block sm:inline">{titleHighlight}</span>
            )}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {ctaText && onCtaClick && (
              <button
                onClick={onCtaClick}
                className="bg-[#081b47] hover:bg-[#1e4cd6] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-all duration-200 shadow-md shadow-blue-950/15 flex items-center gap-2 hover:scale-[1.02] active:scale-95"
              >
                <span>{ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            {secondaryCtaText && secondaryCtaHref && (
              <Link
                href={secondaryCtaHref}
                className="bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs sm:text-sm px-6 py-3 rounded-full border border-slate-200 transition-colors shadow-xs"
              >
                {secondaryCtaText}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
