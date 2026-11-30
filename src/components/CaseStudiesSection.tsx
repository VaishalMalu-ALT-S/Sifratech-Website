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
      className="relative py-24 lg:py-28 bg-[#f3f7fe] text-slate-900 overflow-hidden"
    >
      {/* 090 Soft Dreamy Sky-Blue Studio Backdrop */}
      <Image
        src="/assets/090/0987654321.jpg"
        alt="Case Studies Backdrop"
        fill
        sizes="100vw"
        className="object-cover opacity-55 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-white/80 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Editorial Header + 4 KPI Numbers */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-xl space-y-3">
            <span className="inline-block bg-blue-50 text-[#1e4cd6] border border-blue-200/80 text-[11px] font-bold tracking-wider uppercase px-3.5 py-1 rounded-full">
              Case Studies
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Real Transformations. <br />
              Measurable Outcomes.
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Explore live Oracle Fusion Cloud &amp; E-Business Suite engagements delivered across the UAE, Saudi Arabia, and Qatar.
            </p>
          </div>

          {/* Crisp KPI Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-7 bg-white/90 backdrop-blur-sm border border-slate-200/80 rounded-2xl px-6 py-4 shadow-xs">
            <div>
              <span className="block text-xl sm:text-2xl font-extrabold text-[#081b47] tracking-tight">
                ${counts.rev}B+
              </span>
              <span className="text-[11px] font-medium text-slate-500">Client Revenue</span>
            </div>
            <div>
              <span className="block text-xl sm:text-2xl font-extrabold text-[#081b47] tracking-tight">
                ${counts.val}M+
              </span>
              <span className="text-[11px] font-medium text-slate-500">Project Value</span>
            </div>
            <div>
              <span className="block text-xl sm:text-2xl font-extrabold text-[#081b47] tracking-tight">
                {counts.studies}
              </span>
              <span className="text-[11px] font-medium text-slate-500">Case Studies</span>
            </div>
            <div>
              <span className="block text-xl sm:text-2xl font-extrabold text-[#1e4cd6] tracking-tight">
                {counts.focus}%
              </span>
              <span className="text-[11px] font-medium text-slate-500">Oracle-Focused</span>
            </div>
          </div>
        </div>

        {/* Floating Pill Switcher inspired by Reference 2 */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8">
          {stories.map((item, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 flex items-center gap-2 border ${
                  isActive
                    ? "bg-[#081b47] text-white border-[#081b47] shadow-md shadow-blue-950/15"
                    : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-slate-900"
                }`}
              >
                <span className={isActive ? "text-sky-300" : "text-slate-400"}>
                  {item.num}
                </span>
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Crisp Browser-Frame Showcase Stage inspired by Reference 1 & 2 */}
        <div className="relative">
          {/* Decorative Geometric Accents behind Browser Window */}
          <div className="hidden lg:block absolute -top-6 -left-6 w-28 h-28 rounded-full bg-[#1e4cd6] opacity-90 pointer-events-none" />
          <div className="hidden lg:block absolute -bottom-5 -right-5 w-36 h-20 rounded-3xl bg-[#2ecc71]/85 pointer-events-none" />

          {/* Main Browser Frame */}
          <div className="relative z-10 rounded-3xl bg-white border border-slate-200/90 shadow-2xl shadow-blue-950/10 overflow-hidden">
            {/* Browser Chrome Top Bar */}
            <div className="px-5 py-3.5 bg-slate-50/90 border-b border-slate-200/80 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>

              <div className="hidden sm:flex items-center px-4 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-medium text-slate-500">
                {active.portalUrl}
              </div>

              <div className="text-[11px] font-bold text-[#1e4cd6] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                {active.location} • {active.timeline}
              </div>
            </div>

            {/* Browser Body: Left Editorial UI + Right Visual Device/Photo Preview */}
            <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* LEFT 7 COLS: Headline + 4-Column Feature Grid (matching Reference 1) + Human Lead */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    {active.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                    {active.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {active.subtitle}
                  </p>
                </div>

                {/* Clean 2x2 / 4-Item Feature Grid inspired by Reference 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {active.features.map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      className="p-4 rounded-2xl bg-[#f8faff] border border-blue-100/80 space-y-1"
                    >
                      <div className="text-xs font-extrabold text-[#081b47]">
                        {feat.title}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Human Lead Attribution + Quote + Primary Action */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-blue-100 shrink-0">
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
                      <div className="text-[11px] font-bold text-slate-900 mt-0.5">
                        {active.leadName}{" "}
                        <span className="font-normal text-slate-500">
                          — {active.leadRole}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/case-studies/${active.slug}`}
                      className="bg-[#1e4cd6] hover:bg-[#081b47] text-white font-semibold text-xs px-5 py-2.5 rounded-full transition-all duration-200 inline-flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 group"
                    >
                      <span>Explore Case</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <button
                      onClick={() => onOpenBookCall(`Case Study Walkthrough: ${active.title}`)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs px-4 py-2.5 rounded-full transition-colors hidden sm:inline-block"
                    >
                      Walkthrough
                    </button>
                  </div>
                </div>
              </div>

              {/* RIGHT 5 COLS: Framed Real-World Preview Screen with Live Open-Source Video */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden bg-[#eaf2ff] p-4 sm:p-5 border border-blue-200/70 shadow-inner">
                  <Image
                    src="/assets/090/shutterstock_2261712523.jpg"
                    alt="Icy Glass Frame"
                    fill
                    sizes="500px"
                    className="object-cover opacity-80 pointer-events-none"
                  />
                  {/* Framed Screen Container with Video Player & Image Fallback */}
                  <div className="relative aspect-[4/4.4] w-full rounded-xl overflow-hidden shadow-lg border border-white bg-slate-950 group/video">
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
                        className="object-cover transition-transform duration-700 hover:scale-105"
                      />
                    )}

                    {/* Gradient Protection for Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030919]/90 via-transparent to-[#030919]/40 pointer-events-none" />

                    {/* Top Overlay Badge & Mini Player Controls */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                      <div className="text-[11px] font-semibold text-white/90 drop-shadow-md">
                        {active.videoBadge || "Operational Delivery"}
                      </div>

                      {active.videoUrl && !videoError && (
                        <div className="flex items-center gap-1.5 opacity-0 group-hover/video:opacity-100 transition-opacity duration-200">
                          <button
                            type="button"
                            onClick={togglePlay}
                            className="w-7 h-7 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-transform active:scale-90"
                            aria-label={isPlaying ? "Pause video" : "Play video"}
                          >
                            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={toggleMute}
                            className="w-7 h-7 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-transform active:scale-90"
                            aria-label={isMuted ? "Unmute video" : "Mute video"}
                          >
                            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={toggleFullscreen}
                            className="w-7 h-7 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-transform active:scale-90 hidden sm:flex"
                            aria-label="Fullscreen video"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Floating Metric Overlay inside Preview (cloning user reference media_1796056114263_c88ac692.jpg) */}
                    <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/95 backdrop-blur-md shadow-xl border border-white flex items-center justify-between z-10">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#1e4cd6]">
                          VERIFIED OUTCOME
                        </div>
                        <div className="text-xs font-bold text-slate-900 mt-0.5">
                          {active.impactLabel}
                        </div>
                      </div>
                      <div className="text-2xl font-extrabold text-[#081b47] tracking-tight">
                        {active.impactStat}
                      </div>
                    </div>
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
