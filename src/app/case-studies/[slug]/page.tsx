"use client";

import React, { useState, useRef } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowLeft,
  Play,
  Pause,
  Volume2,
  VolumeX,
  FileText,
  Clock,
  MapPin,
  UserCheck,
  Check,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookCallModal } from "@/components/BookCallModal";
import { SubpageHero } from "@/components/SubpageHero";
import { caseStudies, getCaseStudyBySlug } from "@/data/case-studies";

export default function CaseStudyDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const cs = getCaseStudyBySlug(slug);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState("");
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  if (!cs) {
    return notFound();
  }

  // Bidirectional case study navigation
  const currentIndex = caseStudies.findIndex((item) => item.slug === cs.slug);
  const prevCase = currentIndex > 0 ? caseStudies[currentIndex - 1] : caseStudies[caseStudies.length - 1];
  const nextCase = currentIndex < caseStudies.length - 1 ? caseStudies[currentIndex + 1] : caseStudies[0];

  const handleOpenBook = (topic?: string) => {
    setModalTopic(topic || `Case Briefing: ${cs.title}`);
    setModalOpen(true);
  };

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

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 flex flex-col font-sans-clean">
      <Navbar onOpenBookCall={() => handleOpenBook()} />

      <main className="flex-1">
        {/* Dignified Editorial Subpage Hero */}
        <SubpageHero
          categoryCode={`DOSSIER // CS-${cs.num}`}
          badge={cs.location}
          title={cs.title}
          description={cs.subtitle}
          breadcrumbs={[
            { label: "Case Studies", href: "/case-studies" },
            { label: cs.shortLabel },
          ]}
          ctaText="Schedule Executive Walkthrough"
          onCtaClick={() => handleOpenBook(`Executive Walkthrough: ${cs.title}`)}
          secondaryCtaText="All Case Studies"
          secondaryCtaHref="/case-studies"
        />

        {/* Executive Factsheet Ledger Strip */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 py-6">
              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Outcome Delivered
                </span>
                <div className="font-editorial text-3xl sm:text-4xl text-[#081b47] mt-1 font-medium">
                  {cs.impactStat}
                </div>
                <p className="text-xs text-slate-600 mt-1 font-normal">
                  {cs.impactLabel}
                </p>
              </div>

              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Delivery Velocity
                </span>
                <div className="font-editorial text-3xl sm:text-4xl text-[#1e4cd6] mt-1 font-medium">
                  {cs.timeline}
                </div>
                <p className="text-xs text-slate-600 mt-1 font-normal">
                  Discovery to live cutover
                </p>
              </div>

              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Regional Jurisdiction
                </span>
                <div className="font-editorial text-2xl sm:text-3xl text-[#081b47] mt-1 font-medium">
                  {cs.location}
                </div>
                <p className="text-xs text-slate-600 mt-1 font-normal">
                  On-site sovereign team
                </p>
              </div>

              <div className="p-4 sm:px-6">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
                  Engagement Principal
                </span>
                <div className="font-editorial text-2xl sm:text-3xl text-[#081b47] mt-1 font-medium truncate">
                  {cs.leadName}
                </div>
                <p className="text-xs text-slate-600 mt-1 font-normal">
                  {cs.leadRole}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Case Dossier Body */}
        <section className="py-16 sm:py-20 bg-[#fafbfc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Narrative, Architecture, & Timeline */}
              <div className="lg:col-span-8 space-y-14">
                {/* Media Showcase: Documentary-grade Presentation */}
                <div className="space-y-3">
                  <div className="relative rounded-xs overflow-hidden bg-slate-950 aspect-[16/9] w-full border border-slate-300 shadow-sm">
                    {cs.videoUrl && !videoError ? (
                      <video
                        ref={videoRef}
                        src={cs.videoUrl}
                        poster={cs.photo}
                        autoPlay
                        loop
                        muted={isMuted}
                        playsInline
                        onError={() => setVideoError(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Image
                        src={cs.photo}
                        alt={cs.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 850px"
                        className="object-cover"
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 pointer-events-none" />

                    {/* Documentary Header Bar */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10 text-white">
                      <div className="text-[10px] font-mono tracking-widest uppercase px-3 py-1 rounded-xs bg-black/70 backdrop-blur-xs border border-white/20 text-white/95">
                        {cs.videoBadge}
                      </div>

                      {cs.videoUrl && !videoError && (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={togglePlay}
                            className="w-7 h-7 rounded-xs bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/20 transition-colors"
                            aria-label={isPlaying ? "Pause" : "Play"}
                          >
                            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={toggleMute}
                            className="w-7 h-7 rounded-xs bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/20 transition-colors"
                            aria-label={isMuted ? "Unmute" : "Mute"}
                          >
                            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <div className="text-xs font-mono text-slate-300">
                        Client Entity: <span className="font-semibold text-white">{cs.client}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 font-normal italic">
                    Figure 1.0 — Operational footprint across {cs.location}. Verified in production across active sites.
                  </p>
                </div>

                {/* Section 1: Strategic Challenge (Executive Narrative) */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                    <span className="text-xs font-mono tracking-widest uppercase text-slate-500">
                      01 // Operational Challenge
                    </span>
                  </div>

                  <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#081b47] tracking-tight">
                    Context, Deficiencies &amp; Fiscal Exposure
                  </h2>

                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                    {cs.challenge}
                  </p>

                  {/* High-Impact Pull Quote */}
                  <div className="my-6 p-6 sm:p-8 bg-white border-l-4 border-[#081b47] border border-slate-200 rounded-xs space-y-2">
                    <p className="font-editorial text-base sm:text-lg text-slate-800 italic leading-relaxed">
                      &ldquo;{cs.quote}&rdquo;
                    </p>
                    <div className="text-xs font-semibold text-[#081b47] font-mono uppercase tracking-wider">
                      {cs.leadName} <span className="font-normal text-slate-500">— {cs.leadRole}</span>
                    </div>
                  </div>
                </div>

                {/* Section 2: Technical Architecture (Blueprint Matrix) */}
                <div className="space-y-5">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                    <span className="text-xs font-mono tracking-widest uppercase text-slate-500">
                      02 // Architectural Intervention
                    </span>
                  </div>

                  <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#081b47] tracking-tight">
                    Oracle Fusion Cloud &amp; Middleware Framework
                  </h2>

                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                    {cs.solution}
                  </p>

                  {/* Clean Hairline Architecture Grid */}
                  <div className="border border-slate-300 rounded-xs overflow-hidden divide-y divide-slate-200 bg-white shadow-2xs">
                    <div className="bg-slate-100/90 px-5 py-3 text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold border-b border-slate-200">
                      Production Architecture Specifications
                    </div>
                    {cs.architecture.map((item, idx) => (
                      <div key={idx} className="p-4 sm:px-5 flex items-start gap-3.5 text-xs sm:text-sm text-slate-800">
                        <span className="w-5 h-5 rounded-xs bg-slate-100 text-[#081b47] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 border border-slate-200">
                          {idx + 1}
                        </span>
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 3: Delivery Methodology (Timeline Stepper) */}
                <div className="space-y-5">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                    <span className="text-xs font-mono tracking-widest uppercase text-slate-500">
                      03 // Phased Delivery Chronology
                    </span>
                  </div>

                  <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#081b47] tracking-tight">
                    Milestone Progression ({cs.timeline})
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {cs.timelinePhases.map((phase, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-xs border border-slate-300 bg-white space-y-2.5 shadow-2xs"
                      >
                        <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                          <span className="text-xs font-bold text-[#081b47] uppercase font-mono">
                            {phase.phase}
                          </span>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#081b47] bg-slate-100 px-2 py-0.5 border border-slate-200 rounded-xs">
                            {phase.duration}
                          </span>
                        </div>
                        <ul className="space-y-1.5 text-xs text-slate-600">
                          {phase.activities.map((act, aIdx) => (
                            <li key={aIdx} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-xs bg-[#081b47] mt-1.5 shrink-0" />
                              <span className="leading-snug">{act}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Verified Audit Ledger & Consultation Desk */}
              <div className="lg:col-span-4 space-y-8 sticky top-28">
                {/* Verified Transformation Ledger */}
                <div className="border border-slate-300 rounded-xs p-6 sm:p-7 bg-white shadow-xs space-y-6">
                  <div className="border-b border-slate-200 pb-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block">
                      Audited Impact
                    </span>
                    <h3 className="font-editorial text-xl font-medium text-[#081b47] mt-0.5">
                      Transformation Ledger
                    </h3>
                  </div>

                  <div className="divide-y divide-slate-200 space-y-3">
                    {cs.outcomes.map((out, idx) => (
                      <div key={idx} className="pt-3 first:pt-0">
                        <div className="flex items-baseline justify-between">
                          <span className="font-editorial text-2xl font-bold text-[#081b47]">
                            {out.metric}
                          </span>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-700 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-xs">
                            Audited
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-slate-900 mt-0.5">
                          {out.label}
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed font-normal">
                          {out.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-200">
                    <button
                      onClick={() => handleOpenBook(`Architecture Walkthrough: ${cs.title}`)}
                      className="w-full bg-[#081b47] hover:bg-[#0c245e] text-white font-semibold text-xs uppercase tracking-wider py-3.5 rounded-sm transition-colors shadow-2xs"
                    >
                      Schedule Technical Briefing
                    </button>
                    <span className="text-[10px] text-slate-500 font-mono text-center block mt-2">
                      NDA-governed executive advisory session
                    </span>
                  </div>
                </div>

                {/* Editorial Case Navigation */}
                <div className="border border-slate-300 rounded-xs p-5 bg-white space-y-3 shadow-2xs">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block">
                    Regional Dossier Archive
                  </span>

                  <div className="space-y-2">
                    <Link
                      href={`/case-studies/${prevCase.slug}`}
                      className="block p-3 rounded-xs border border-slate-200 hover:border-slate-400 hover:bg-slate-50 transition-colors group"
                    >
                      <div className="text-[10px] font-mono text-slate-500 uppercase flex items-center gap-1">
                        <ArrowLeft className="w-3 h-3" />
                        <span>Previous Engagement</span>
                      </div>
                      <div className="text-xs font-semibold text-slate-900 group-hover:text-[#1e4cd6] mt-1 truncate">
                        {prevCase.shortLabel}: {prevCase.title}
                      </div>
                    </Link>

                    <Link
                      href={`/case-studies/${nextCase.slug}`}
                      className="block p-3 rounded-xs border border-slate-200 hover:border-slate-400 hover:bg-slate-50 transition-colors group"
                    >
                      <div className="text-[10px] font-mono text-slate-500 uppercase flex items-center justify-end gap-1">
                        <span>Next Engagement</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                      <div className="text-xs font-semibold text-slate-900 group-hover:text-[#1e4cd6] mt-1 truncate text-right">
                        {nextCase.shortLabel}: {nextCase.title}
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenBookCall={() => handleOpenBook()} />

      <BookCallModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTopic={modalTopic}
      />
    </div>
  );
}
