"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, Pause, Volume2, VolumeX, Maximize2 } from "lucide-react";

interface CaseStudiesSectionProps {
  onOpenBookCall: (caseStudyTitle?: string) => void;
}

interface CaseStudyStory {
  id: string;
  slug: string;
  num: string;
  shortLabel: string;
  portalUrl: string;
  location: string;
  timeline: string;
  title: string;
  subtitle: string;
  features: { title: string; desc: string }[];
  impactStat: string;
  impactLabel: string;
  photo: string;
  videoUrl?: string;
  videoBadge?: string;
  leadName: string;
  leadRole: string;
  leadImage: string;
  quote: string;
  tags: string[];
}

export function CaseStudiesSection({ onOpenBookCall }: CaseStudiesSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hasScrolledIntoView, setHasScrolledIntoView] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const [counts, setCounts] = useState({
    rev: 0,
    val: 0,
    studies: 0,
    focus: 0,
  });

  const stories: CaseStudyStory[] = [
    {
      id: "cs-01",
      slug: "uae-construction",
      num: "01",
      shortLabel: "UAE Construction",
      portalUrl: "erp.gcc-contracting.ae/oracle-ppm",
      location: "Dubai, UAE",
      timeline: "16 Weeks",
      title: "Tier-1 Contracting EBS to Fusion Cloud Migration",
      subtitle:
        "Unified Oracle PPM, Procurement, and Financials across 40+ active mega-project sites — replacing disconnected spreadsheets with real-time margin visibility.",
      features: [
        { title: "Live WBS Costing", desc: "Daily cost-to-complete visibility across every site." },
        { title: "FIDIC Claims", desc: "Automated subcontractor IPC & retention workflows." },
        { title: "Zero-Downtime Cutover", desc: "Clean migration from legacy EBS 12.1 to Cloud." },
        { title: "18% Margin Saved", desc: "Eliminated billing leakage and manual errors." },
      ],
      impactStat: "18%",
      impactLabel: "Project Margin Recovered",
      photo: "/assets/sectors/construction.jpg",
      videoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/23/Time-lapse_of_building_demolition_and_reconstruction_in_Zurich.webm",
      videoBadge: "High-Rise Construction Time-lapse",
      leadName: "Harvey Specter",
      leadRole: "Engagement Director",
      leadImage: "/assets/team/harvey_specter.jpg",
      quote:
        "Project directors now open one portal on Monday morning and see exact cost-to-complete across 40+ sites.",
      tags: ["Oracle PPM", "Procurement Cloud", "OTBI Analytics"],
    },
    {
      id: "cs-02",
      slug: "ksa-healthcare",
      num: "02",
      shortLabel: "KSA Healthcare",
      portalUrl: "cloud.riyadh-medgroup.sa/zatca-hub",
      location: "Riyadh, KSA",
      timeline: "12 Weeks",
      title: "Multi-Hospital ZATCA Phase 2 & Clinical Supply Chain",
      subtitle:
        "Connected 11 hospital pharmacies and central finance on Oracle Fusion Inventory and Financials with automated ZATCA Phase 2 XML clearance.",
      features: [
        { title: "ZATCA Fatoora XML", desc: "Instant real-time e-invoice clearance & QR." },
        { title: "99.4% Stock Accuracy", desc: "Automated barcode batch & expiry tracking." },
        { title: "Faster Claims", desc: "3.5x faster insurance & payer reconciliation." },
        { title: "Clinical Focus", desc: "Pharmacists freed from manual stock audits." },
      ],
      impactStat: "99.4%",
      impactLabel: "Inventory Accuracy",
      photo: "/assets/sectors/healthcare.jpg",
      videoUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Nueva_Central_de_la_Asistencia_P%C3%BAblica.webm",
      videoBadge: "Clinical Operations & Facility Overview",
      leadName: "Sarah Williams",
      leadRole: "Finance & ZATCA Lead",
      leadImage: "/assets/team/sarah_williams.jpg",
      quote:
        "Teams spend their time with patients instead of chasing stock counts, and every tax invoice clears instantly.",
      tags: ["Oracle Financials", "Inventory & WMS", "ZATCA Phase 2"],
    },
    {
      id: "cs-03",
      slug: "qatar-maritime",
      num: "03",
      shortLabel: "Qatar Maritime",
      portalUrl: "ops.doha-maritime.qa/oic-bridge",
      location: "Doha, Qatar",
      timeline: "18 Weeks",
      title: "Sovereign Maritime & Energy Hybrid OIC Integration",
      subtitle:
        "Bridged live port dispatch telemetry with shore Oracle Cloud Financials via Oracle Integration Cloud (OIC), eliminating 48-hour manual billing lags.",
      features: [
        { title: "Real-Time OIC Sync", desc: "Automated vessel-to-ledger port billing feeds." },
        { title: "30% Turnaround", desc: "Faster berth & dry-docking operational cycles." },
        { title: "Multi-Currency GL", desc: "Automated FX revaluation across global ports." },
        { title: "Bank Host-to-Host", desc: "Direct encrypted payment rails via OCI." },
      ],
      impactStat: "30%",
      impactLabel: "Faster Vessel Turnaround",
      photo: "/assets/sectors/marine.jpg",
      videoUrl: "https://upload.wikimedia.org/wikipedia/commons/7/73/Container_ship.webm",
      videoBadge: "Maritime Logistics & Port Operations",
      leadName: "Omar Khalid",
      leadRole: "SCM & Logistics Lead",
      leadImage: "/assets/team/omar_khalid.jpg",
      quote:
        "Connecting shore finance and live port operations eliminated thousands of hours of manual reconciliation.",
      tags: ["Oracle OIC", "Asset Management", "Multi-Currency GL"],
    },
    {
      id: "cs-04",
      slug: "dubai-hospitality",
      num: "04",
      shortLabel: "Dubai Hospitality",
      portalUrl: "hcm.luxury-resorts.ae/wps-cloud",
      location: "Dubai, UAE",
      timeline: "14 Weeks",
      title: "Luxury Hotel Portfolio Multi-Property ERP Consolidation",
      subtitle:
        "Consolidated 9 five-star properties onto one unified Oracle HCM, UAE WPS Payroll, and Cloud Financials platform with automated 24/7 POS revenue sync.",
      features: [
        { title: "Automated UAE WPS", desc: "Run multi-property payroll in hours, not a week." },
        { title: "24/7 POS Sync", desc: "Automated nightly F&B and room revenue feeds." },
        { title: "60% Faster Close", desc: "Unified group-wide monthly consolidation." },
        { title: "ESS Mobile Portal", desc: "Self-service leave & roster approvals for staff." },
      ],
      impactStat: "60%",
      impactLabel: "Faster Group Close",
      photo: "/assets/sectors/hospitality.jpg",
      videoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/08/Dubai%2C_UAE.webm",
      videoBadge: "Dubai Destination & Portfolio Skyline",
      leadName: "Amelia Carter",
      leadRole: "HCM & Payroll Lead",
      leadImage: "/assets/team/amelia_carter.jpg",
      quote:
        "HR teams across all 9 properties now run compliant UAE WPS payroll in hours instead of an entire week.",
      tags: ["Oracle HCM Cloud", "UAE WPS Payroll", "EPM Planning"],
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasScrolledIntoView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasScrolledIntoView) return;

    let step = 0;
    const totalSteps = 35;
    const interval = setInterval(() => {
      step++;
      const progress = step / totalSteps;
      setCounts({
        rev: Math.round(5 * progress),
        val: Math.round(2 * progress),
        studies: Math.round(4 * progress),
        focus: Math.round(100 * progress),
      });

      if (step >= totalSteps) {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [hasScrolledIntoView]);

  useEffect(() => {
    setVideoError(false);
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, [activeIdx]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const toggleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  const active = stories[activeIdx];

  return (
    <section
      id="case-studies"
      ref={sectionRef}
      className="relative py-24 lg:py-28 bg-[#f8f9fb] text-slate-900 border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Dossier Index + Editorial Header + 4 KPI Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#081b47]">
              <span className="w-2 h-2 rounded-xs bg-[#081b47]" />
              <span>Executive Dossiers // GCC Engagements</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#081b47] tracking-tight leading-[1.15]">
              Empirical Transformations. <br />
              Verifiable Outcomes.
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-sans-clean">
              Audited Oracle Fusion Cloud and E-Business Suite implementations across the UAE, Kingdom of Saudi Arabia, and Qatar.
            </p>
          </div>

          {/* Clean Ledger KPI Strip (No bubbly shadows) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 divide-x divide-slate-200 border border-slate-200 bg-white shadow-xs rounded-sm">
            <div className="p-4 sm:px-5">
              <span className="font-editorial text-2xl sm:text-3xl font-medium text-[#081b47] block">
                ${counts.rev}B+
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mt-0.5 block">
                Client Revenue
              </span>
            </div>
            <div className="p-4 sm:px-5">
              <span className="font-editorial text-2xl sm:text-3xl font-medium text-[#081b47] block">
                ${counts.val}M+
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mt-0.5 block">
                Project Value
              </span>
            </div>
            <div className="p-4 sm:px-5">
              <span className="font-editorial text-2xl sm:text-3xl font-medium text-[#081b47] block">
                {counts.studies}
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mt-0.5 block">
                Dossiers
              </span>
            </div>
            <div className="p-4 sm:px-5">
              <span className="font-editorial text-2xl sm:text-3xl font-medium text-[#1e4cd6] block">
                {counts.focus}%
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mt-0.5 block">
                Oracle Practice
              </span>
            </div>
          </div>
        </div>

        {/* Architectural Case Study Dossier Tab Strip (No bubbly floating pills) */}
        <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-none mb-8">
          {stories.map((item, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group px-5 py-3.5 text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-3 shrink-0 border-b-2 -mb-[2px] ${
                  isActive
                    ? "border-[#081b47] text-[#081b47] font-semibold bg-white"
                    : "border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300"
                }`}
              >
                <span className={isActive ? "text-[#1e4cd6] font-bold" : "text-slate-400 group-hover:text-slate-600"}>
                  {item.num}
                </span>
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Executive Case Study Briefing Card */}
        <div className="bg-white border border-slate-200 shadow-sm rounded-sm overflow-hidden">
          {/* Metadata Top Ledger Bar */}
          <div className="px-6 py-3.5 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs font-mono uppercase tracking-wider text-slate-600">
            <div className="flex items-center gap-3">
              <span className="font-bold text-[#081b47]">DOSSIER REF // CS-{active.num}</span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-500">{active.location}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-slate-500">VELOCITY: {active.timeline}</span>
              <span className="text-slate-300">|</span>
              <span className="text-[#1e4cd6] font-semibold">VERIFIED ARCHITECTURE</span>
            </div>
          </div>

          {/* Dossier Body: 2-Column Split */}
          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* LEFT 7 COLS: Narrative & Strategic Execution */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 bg-slate-100 text-slate-700 border border-slate-200 rounded-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#081b47] tracking-tight leading-snug">
                  {active.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans-clean">
                  {active.subtitle}
                </p>
              </div>

              {/* Clean Architectural 2x2 Feature Ledger */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-slate-200 border border-slate-200 rounded-xs overflow-hidden">
                {active.features.map((feat, fIdx) => (
                  <div key={fIdx} className="p-4 bg-white space-y-1">
                    <div className="text-xs font-bold text-[#081b47] tracking-tight">
                      {feat.title}
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Engagement Lead Attribution & Executive CTAs */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden border border-slate-300 shrink-0">
                    <Image
                      src={active.leadImage}
                      alt={active.leadName}
                      fill
                      sizes="44px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-700 italic leading-snug line-clamp-2">
                      &ldquo;{active.quote}&rdquo;
                    </p>
                    <div className="text-[11px] font-semibold text-[#081b47] mt-0.5">
                      {active.leadName}{" "}
                      <span className="font-normal text-slate-500">
                        — {active.leadRole}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    href={`/case-studies/${active.slug}`}
                    className="inline-flex items-center gap-2 bg-[#081b47] hover:bg-[#0c245e] text-white text-xs font-semibold px-4 py-2.5 rounded-sm transition-colors uppercase tracking-wider"
                  >
                    <span>Read Dossier</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    onClick={() => onOpenBookCall(`Executive Briefing: ${active.title}`)}
                    className="inline-flex items-center text-xs font-semibold text-slate-700 hover:text-[#081b47] border border-slate-300 hover:border-slate-800 px-3.5 py-2.5 rounded-sm transition-colors uppercase tracking-wider hidden sm:inline-flex"
                  >
                    Briefing
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT 5 COLS: Documentary Media Framing (Integrated Caption Ledger, NO floating sticker card) */}
            <div className="lg:col-span-5">
              <div className="border border-slate-200 bg-slate-900 rounded-sm overflow-hidden shadow-xs">
                {/* Visual Media Container */}
                <div className="relative aspect-[4/3.2] w-full bg-slate-950 group/video">
                  {active.videoUrl && !videoError ? (
                    <video
                      ref={videoRef}
                      key={active.videoUrl}
                      src={active.videoUrl}
                      poster={active.photo}
                      autoPlay
                      loop
                      muted={isMuted}
                      playsInline
                      onError={() => setVideoError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src={active.photo}
                      alt={active.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="object-cover"
                    />
                  )}

                  {/* Gradient Scrim for Controls Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40 pointer-events-none" />

                  {/* Top Bar: Editorial Tag + Controls */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/90 bg-black/60 px-2 py-0.5 rounded-xs backdrop-blur-xs">
                      {active.videoBadge || "OPERATIONAL FOOTAGE"}
                    </span>

                    {active.videoUrl && !videoError && (
                      <div className="flex items-center gap-1.5 opacity-80 group-hover/video:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={togglePlay}
                          className="w-7 h-7 rounded-xs bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/20 transition-transform active:scale-95"
                          aria-label={isPlaying ? "Pause video" : "Play video"}
                        >
                          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={toggleMute}
                          className="w-7 h-7 rounded-xs bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/20 transition-transform active:scale-95"
                          aria-label={isMuted ? "Unmute video" : "Mute video"}
                        >
                          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={toggleFullscreen}
                          className="w-7 h-7 rounded-xs bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/20 transition-transform active:scale-95 hidden sm:flex"
                          aria-label="Fullscreen video"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Integrated Editorial Outcome Ledger Bar (Directly attached at bottom, NO floating sticker card) */}
                <div className="p-4 bg-slate-900 border-t border-slate-800 text-white flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                      Audited Verified Impact
                    </div>
                    <div className="text-xs font-semibold text-white mt-0.5 truncate">
                      {active.impactLabel}
                    </div>
                  </div>
                  <div className="font-editorial text-3xl font-medium text-sky-400 shrink-0">
                    {active.impactStat}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
