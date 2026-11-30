"use client";

import React, { useState, useRef, useEffect } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowLeft,
  Calendar,
  MapPin,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  CheckCircle2,
  Layers,
  Quote,
  TrendingUp,
  Clock,
  Shield,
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

  // Find previous and next case study for bidirectional navigation
  const currentIndex = caseStudies.findIndex((item) => item.slug === cs.slug);
  const prevCase = currentIndex > 0 ? caseStudies[currentIndex - 1] : caseStudies[caseStudies.length - 1];
  const nextCase = currentIndex < caseStudies.length - 1 ? caseStudies[currentIndex + 1] : caseStudies[0];

  const handleOpenBook = (topic?: string) => {
    setModalTopic(topic || `Case Study Walkthrough: ${cs.title}`);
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
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenBookCall={() => handleOpenBook()} />

      <main className="flex-1">
        <SubpageHero
          badge={`Engagement ${cs.num} • ${cs.location}`}
          title={cs.title}
          description={cs.subtitle}
          breadcrumbs={[
            { label: "Case Studies", href: "/case-studies" },
            { label: cs.shortLabel },
          ]}
          ctaText="Schedule Technical Briefing"
          onCtaClick={() => handleOpenBook(`Briefing: ${cs.title}`)}
          secondaryCtaText="All Case Studies"
          secondaryCtaHref="/case-studies"
        />

        {/* Executive Impact Highlights Banner */}
        <section className="py-8 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="p-4 rounded-2xl bg-white border border-slate-200">
                <span className="text-[11px] font-bold uppercase text-slate-500 block">
                  Outcome Delivered
                </span>
                <span className="text-2xl font-extrabold text-[#081b47] block mt-1">
                  {cs.impactStat}
                </span>
                <span className="text-xs text-slate-600 font-medium">
                  {cs.impactLabel}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200">
                <span className="text-[11px] font-bold uppercase text-slate-500 block">
                  Delivery Speed
                </span>
                <span className="text-2xl font-extrabold text-[#1e4cd6] block mt-1">
                  {cs.timeline}
                </span>
                <span className="text-xs text-slate-600 font-medium">
                  Discovery to Cutover
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200">
                <span className="text-[11px] font-bold uppercase text-slate-500 block">
                  Regional Location
                </span>
                <span className="text-2xl font-extrabold text-[#081b47] block mt-1">
                  {cs.location}
                </span>
                <span className="text-xs text-slate-600 font-medium">
                  On-site architecture
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200">
                <span className="text-[11px] font-bold uppercase text-slate-500 block">
                  Lead Architect
                </span>
                <span className="text-lg font-extrabold text-[#081b47] block mt-1 truncate">
                  {cs.leadName}
                </span>
                <span className="text-xs text-slate-600 font-medium">
                  {cs.leadRole}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Engagement Narrative */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: Problem, Solution, Architecture & Timeline */}
              <div className="lg:col-span-8 space-y-12">
                {/* Media Showcase: Video or High-Res Photography */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-slate-950 aspect-video w-full group/video border border-slate-200">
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
                      sizes="(max-width: 1024px) 100vw, 800px"
                      className="object-cover"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/40 pointer-events-none" />

                  {/* Video Top Controls */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="text-xs font-bold text-white bg-slate-900/80 px-3 py-1 rounded-full backdrop-blur-md border border-white/20">
                      {cs.videoBadge}
                    </span>

                    {cs.videoUrl && !videoError && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={togglePlay}
                          className="w-8 h-8 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-transform active:scale-90"
                          aria-label={isPlaying ? "Pause" : "Play"}
                        >
                          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={toggleMute}
                          className="w-8 h-8 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-transform active:scale-90"
                          aria-label={isMuted ? "Unmute" : "Mute"}
                        >
                          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-xs sm:text-sm font-medium text-slate-200">
                      Client: {cs.client}
                    </p>
                  </div>
                </div>

                {/* Challenge & Solution Sections */}
                <div className="space-y-6">
                  <div>
                    <span className="text-xs font-bold text-[#1e4cd6] uppercase tracking-wider">
                      The Operational Challenge
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                      Context &amp; Pre-Transformation State
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                      {cs.challenge}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                      The Engineered Solution
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                      Oracle Fusion &amp; OIC Architecture
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                      {cs.solution}
                    </p>
                  </div>
                </div>

                {/* Architecture Components */}
                <div className="p-8 rounded-3xl bg-[#f8fafd] border border-blue-100 space-y-4">
                  <div className="flex items-center gap-3">
                    <Layers className="w-5 h-5 text-[#1e4cd6]" />
                    <h3 className="text-base font-bold text-slate-900">
                      Oracle Architecture Blueprint
                    </h3>
                  </div>
                  <div className="space-y-2.5 pt-2">
                    {cs.architecture.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Phased Timeline */}
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-bold text-[#1e4cd6] uppercase tracking-wider">
                      Delivery Methodology
                    </span>
                    <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                      Phased Implementation Timeline ({cs.timeline})
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {cs.timelinePhases.map((phase, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-[#081b47]">
                            {phase.phase}
                          </span>
                          <span className="text-[11px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                            {phase.duration}
                          </span>
                        </div>
                        <ul className="space-y-1 text-xs text-slate-600">
                          {phase.activities.map((act, aIdx) => (
                            <li key={aIdx} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                              <span>{act}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lead Architect Quote */}
                <div className="p-6 rounded-3xl bg-gradient-to-r from-[#081b47] to-[#122e70] text-white space-y-4 flex flex-col sm:flex-row items-center gap-6">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-sky-300 shrink-0">
                    <Image
                      src={cs.leadImage}
                      alt={cs.leadName}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs sm:text-sm text-slate-200 italic leading-relaxed">
                      &ldquo;{cs.quote}&rdquo;
                    </p>
                    <div className="text-xs font-bold text-sky-300">
                      {cs.leadName} — <span className="font-normal text-slate-300">{cs.leadRole}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Outcomes Matrix & Booking Card */}
              <div className="lg:col-span-4 space-y-6">
                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-lg shadow-blue-950/5 space-y-6">
                  <div>
                    <span className="text-xs font-bold text-[#1e4cd6] uppercase tracking-wider block">
                      Transformation Metrics
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-1">
                      Verified Business Impact
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {cs.outcomes.map((out, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1"
                      >
                        <div className="text-xl font-extrabold text-[#081b47]">
                          {out.metric}
                        </div>
                        <div className="text-xs font-bold text-slate-800">
                          {out.label}
                        </div>
                        <p className="text-[11px] text-slate-600 leading-snug">
                          {out.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <button
                      onClick={() => handleOpenBook(`Detailed Architecture Review: ${cs.title}`)}
                      className="w-full bg-[#081b47] hover:bg-[#1e4cd6] text-white font-bold text-xs py-3.5 rounded-full transition-colors shadow-md shadow-blue-950/15"
                    >
                      Schedule Technical Briefing
                    </button>
                  </div>
                </div>

                {/* Bidirectional Case Study Navigation */}
                <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Browse Other Engagements
                  </h4>

                  <div className="space-y-2">
                    <Link
                      href={`/case-studies/${prevCase.slug}`}
                      className="block p-3 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 transition-colors group"
                    >
                      <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                        <ArrowLeft className="w-3 h-3" />
                        <span>Previous Engagement</span>
                      </div>
                      <div className="text-xs font-bold text-slate-900 group-hover:text-[#1e4cd6] mt-0.5 truncate">
                        {prevCase.shortLabel}: {prevCase.title}
                      </div>
                    </Link>

                    <Link
                      href={`/case-studies/${nextCase.slug}`}
                      className="block p-3 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 transition-colors group"
                    >
                      <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center justify-end gap-1">
                        <span>Next Engagement</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                      <div className="text-xs font-bold text-slate-900 group-hover:text-[#1e4cd6] mt-0.5 truncate text-right">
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
