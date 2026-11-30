import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, Compass } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f4f8ff] text-slate-900 flex flex-col justify-between p-6">
      <header className="max-w-7xl mx-auto w-full py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <BrandLogo variant="dark" />
        </Link>
        <Link
          href="/book-a-call"
          className="text-xs font-bold text-white bg-[#081b47] hover:bg-[#1e4cd6] px-4 py-2 rounded-full transition-colors"
        >
          Book a Call
        </Link>
      </header>

      <main className="max-w-xl mx-auto text-center space-y-6 py-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 text-[#1e4cd6] border border-blue-200/80 text-xs font-bold uppercase tracking-wider">
          <span>Error 404 • Page Not Found</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-[#081b47] tracking-tight">
          Enterprise Pathway Not Located.
        </h1>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
          The requested technical documentation, case study, or practice route does not exist or has been relocated to another GCC practice area.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Link
            href="/"
            className="bg-[#081b47] hover:bg-[#1e4cd6] text-white font-bold text-xs px-6 py-3 rounded-full transition-all flex items-center gap-2 shadow-md shadow-blue-950/15"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>

          <Link
            href="/what-we-offer"
            className="bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs px-6 py-3 rounded-full border border-slate-200 transition-colors shadow-xs flex items-center gap-2"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Practices</span>
          </Link>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto w-full text-center text-xs text-slate-400 py-4 border-t border-slate-200/60">
        © Copyright by Sifratech. All rights reserved. • Dubai • Riyadh • Doha
      </footer>
    </div>
  );
}
