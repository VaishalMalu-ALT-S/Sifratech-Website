"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HeroSectionProps {
  onOpenBookCall: () => void;
}

export function HeroSection({ onOpenBookCall }: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // High-performance 60fps 3D Perspective Wave Pattern Canvas (matching media_1796016507700_2a81bac1.jpg)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;

    // Pause animation when hero is off-screen to save 100% CPU/GPU
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(canvas);

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!canvas || !canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    // Optimized grid configuration
    const cols = 38;
    const rows = 18;
    let t = 0;

    const render = () => {
      animationFrameId = requestAnimationFrame(render);
      if (!isVisible) return;

      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Perspective origin (positioned towards right-center matching reference)
      const startX = width * 0.15;
      const gridW = width * 0.95;
      const startY = height * 0.28;
      const gridH = height * 0.72;

      // Calculate 2D projected coordinates for all grid points
      const points: Array<Array<{ x: number; y: number; alpha: number; z: number }>> = [];

      for (let r = 0; r < rows; r++) {
        const rowPoints: Array<{ x: number; y: number; alpha: number; z: number }> = [];
        const rFrac = r / (rows - 1);
        // Perspective spread: rows closer to bottom expand outward
        const rowScale = 0.55 + rFrac * 0.65;
        const currentY = startY + rFrac * gridH;

        for (let c = 0; c < cols; c++) {
          const cFrac = c / (cols - 1);
          const currentX = startX + (cFrac - 0.5) * gridW * rowScale + width * 0.35;

          // Gentle layered wave ripples
          const wave1 = Math.sin(cFrac * 6.0 + t * 1.4 + rFrac * 3.0) * 22;
          const wave2 = Math.cos(cFrac * 3.5 - t * 0.9 + rFrac * 4.0) * 14;
          const wave3 = Math.sin(t * 0.7 + cFrac * 4.0) * 8;
          const elevation = (wave1 + wave2 + wave3) * (0.3 + rFrac * 0.7);

          // Alpha fades gently toward the top and left to keep hero text ultra-legible
          const textFade = Math.min(Math.max((currentX - width * 0.25) / (width * 0.4), 0.1), 1.0);
          const edgeFade = Math.sin(cFrac * Math.PI) * Math.sin(rFrac * Math.PI * 0.9 + 0.1);
          const alpha = Math.min(Math.max(textFade * edgeFade * (0.2 + rFrac * 0.65), 0.04), 0.85);

          rowPoints.push({
            x: currentX,
            y: currentY + elevation,
            alpha,
            z: elevation,
          });
        }
        points.push(rowPoints);
      }

      // 1. Draw horizontal undulating mesh lines (batched path for maximum performance)
      for (let r = 0; r < rows; r++) {
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const p = points[r][c];
          if (c === 0) {
            ctx.moveTo(p.x, p.y);
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        const rowAlpha = (0.06 + (r / rows) * 0.14).toFixed(3);
        ctx.strokeStyle = `rgba(30, 76, 214, ${rowAlpha})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      // 2. Draw vertical connecting perspective lines
      for (let c = 0; c < cols; c += 2) {
        ctx.beginPath();
        for (let r = 0; r < rows; r++) {
          const p = points[r][c];
          if (r === 0) {
            ctx.moveTo(p.x, p.y);
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.strokeStyle = "rgba(30, 76, 214, 0.05)";
        ctx.lineWidth = 0.65;
        ctx.stroke();
      }

      // 3. Draw soft royal-blue particle nodes on light frosted glass
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = points[r][c];
          if (p.alpha < 0.08) continue;

          const radius = (0.8 + (r / rows) * 1.4);
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(30, 76, 214, ${p.alpha * 0.45})`;
          ctx.fill();
        }
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative min-h-[88vh] flex flex-col justify-center pt-32 pb-16 bg-[#f4f8ff] overflow-hidden">
      {/* Background: IconImage 0987y6t Fluted Frosted Architectural Glass Wave */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <Image
          src="/assets/hero-themes/0987y6t.jpg"
          alt="Fluted Frosted Architectural Glass Backdrop"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/55 via-white/25 to-white/85" />
      </div>

      {/* Particle Wave Canvas Overlay (Sole background animation) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* 2027 Centered Dubai Executive Hero Architecture */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center space-y-12">
        {/* Top Centered Authority Block */}
        <div className="max-w-4xl mx-auto space-y-7">
          {/* Regional Practice Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xs bg-white/95 border border-slate-300 text-xs font-mono uppercase tracking-widest text-[#081b47] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-xs bg-[#081b47]" />
            <span>Dubai Internet City • Riyadh • Doha</span>
          </div>

          {/* Monumental Executive Headline */}
          <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[4.75rem] font-medium text-[#081b47] tracking-tight leading-[1.08]">
            Oracle ERP. Middle East.{" "}
            <span className="block sm:inline text-[#1e4cd6] italic font-normal">
              Done right.
            </span>
          </h1>

          {/* C-Suite Subcopy */}
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto font-sans-clean font-normal">
            End-to-end Oracle Fusion Cloud and E-Business Suite transformation for sovereign entities, conglomerates, and high-growth enterprises across the GCC.
          </p>

          {/* High-Contrast Luxury Action Pair */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              onClick={onOpenBookCall}
              className="group bg-[#081b47] hover:bg-[#0c245e] text-white font-semibold text-xs uppercase tracking-wider px-7 py-4 rounded-sm transition-colors shadow-xs inline-flex items-center gap-2.5"
            >
              <span>Schedule Executive Briefing</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <Link
              href="/case-studies"
              className="bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs uppercase tracking-wider px-6 py-4 rounded-sm border border-slate-300 transition-colors shadow-2xs"
            >
              Explore Case Outcomes
            </Link>
          </div>
        </div>

        {/* Bottom Architectural Credibility Dock */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
          <div className="p-5 rounded-sm bg-white/95 border border-slate-300 shadow-2xs hover:border-[#081b47] transition-colors">
            <div className="font-editorial text-3xl font-medium text-[#081b47] tracking-tight">$5B+</div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#081b47] font-semibold mt-1">Client Revenue Supported</div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed font-sans-clean">
              Multi-entity finance &amp; supply chains across GCC
            </p>
          </div>

          <div className="p-5 rounded-sm bg-white/95 border border-slate-300 shadow-2xs hover:border-[#081b47] transition-colors">
            <div className="font-editorial text-3xl font-medium text-[#081b47] tracking-tight">100%</div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#081b47] font-semibold mt-1">Oracle-Focused Practice</div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed font-sans-clean">
              Dedicated Fusion Cloud, EBS, OIC &amp; Redwood teams
            </p>
          </div>

          <div className="p-5 rounded-sm bg-white/95 border border-slate-300 shadow-2xs hover:border-[#081b47] transition-colors">
            <div className="font-editorial text-2xl sm:text-3xl font-medium text-[#081b47] tracking-tight truncate">ZATCA &amp; WPS</div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#081b47] font-semibold mt-1">GCC Native Compliance</div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed font-sans-clean">
              Phase 2 XML, UAE Corporate Tax &amp; Saudi GOSI
            </p>
          </div>

          <div className="p-5 rounded-sm bg-white/95 border border-slate-300 shadow-2xs hover:border-[#081b47] transition-colors flex flex-col justify-between">
            <div className="flex -space-x-2">
              {[
                { src: "/assets/team/harvey_specter.jpg", alt: "Harvey Specter" },
                { src: "/assets/team/sarah_williams.jpg", alt: "Sarah Williams" },
                { src: "/assets/team/emma_cooper.jpg", alt: "Emma Cooper" },
                { src: "/assets/team/omar_khalid.jpg", alt: "Omar Khalid" },
                { src: "/assets/team/amelia_carter.jpg", alt: "Amelia Carter" },
              ].map((member) => (
                <div
                  key={member.alt}
                  className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-2xs"
                >
                  <Image
                    src={member.src}
                    alt={member.alt}
                    fill
                    sizes="32px"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
            <div className="mt-2">
              <div className="text-xs font-mono uppercase tracking-wider text-[#081b47] font-semibold">Senior-Led Delivery</div>
              <p className="text-xs text-slate-600 mt-0.5 leading-snug font-sans-clean">
                Principal architects from discovery to go-live
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
