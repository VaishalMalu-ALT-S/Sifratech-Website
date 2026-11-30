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
  categoryCode?: string;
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
  categoryCode,
}: SubpageHeroProps) {
  return (
    <section className="relative pt-36 pb-14 sm:pt-40 sm:pb-16 bg-[#fafbfc] border-b border-slate-200/90 overflow-hidden">
      {/* Subtle architectural grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#081b47_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Eyebrow & Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200/80">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] font-medium tracking-wide uppercase text-slate-500">
            <Link href="/" className="hover:text-[#081b47] transition-colors">
              Sifra Tech
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <span className="text-slate-300">/</span>
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-[#081b47] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-slate-900">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 text-[11px] font-mono tracking-wider text-slate-500 uppercase">
            {categoryCode && <span className="font-bold text-slate-800">{categoryCode}</span>}
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1e4cd6]" />
            <span className="font-semibold text-slate-700">{badge}</span>
          </div>
        </div>

        {/* Hero Narrative Block */}
        <div className="max-w-4xl space-y-6">
          <h1 className="font-editorial text-3xl sm:text-5xl lg:text-[3.25rem] font-medium text-[#081b47] tracking-tight leading-[1.12]">
            {title}{" "}
            {titleHighlight && (
              <span className="text-[#1e4cd6] italic font-normal block sm:inline">
                {titleHighlight}
              </span>
            )}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-3xl">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-3">
            {ctaText && onCtaClick && (
              <button
                onClick={onCtaClick}
                className="bg-[#081b47] hover:bg-[#1e4cd6] text-white font-semibold text-xs tracking-wide px-7 py-3.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-md hover:scale-[1.01] active:scale-95 inline-flex items-center gap-2.5"
              >
                <span>{ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {secondaryCtaText && secondaryCtaHref && (
              <Link
                href={secondaryCtaHref}
                className="bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs tracking-wide px-6 py-3.5 rounded-full border border-slate-200/90 transition-colors shadow-xs"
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
