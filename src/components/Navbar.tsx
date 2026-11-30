"use client";

import React, { useState, useEffect } from "react";
import { BrandLogo } from "./BrandLogo";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenBookCall: () => void;
}

export function Navbar({ onOpenBookCall }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("what-we-offer");

  const navLinks = [
    { label: "What We Offer", href: "#what-we-offer", id: "what-we-offer" },
    { label: "Industries", href: "#industries", id: "industries" },
    { label: "Case Studies", href: "#case-studies", id: "case-studies" },
    { label: "AI Solutions", href: "#ai-solutions", id: "ai-solutions" },
    { label: "Events & Blogs", href: "#events-blogs", id: "events-blogs" },
    { label: "Career", href: "#career", id: "career" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveSection(id);
    setMobileMenuOpen(false);

    const target = document.getElementById(id);
    if (target) {
      const yOffset = -72;
      const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    } else if (id === "career" || id === "events-blogs") {
      const footer = document.getElementById("footer");
      if (footer) {
        footer.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          setIsScrolled(scrollY > 20);

          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (docHeight > 0) {
            setScrollProgress(Math.min(100, Math.max(0, (scrollY / docHeight) * 100)));
          }

          const sections = ["what-we-offer", "industries", "case-studies", "ai-solutions"];
          for (const s of sections) {
            const el = document.getElementById(s);
            if (el) {
              const rect = el.getBoundingClientRect();
              if (rect.top <= 240 && rect.bottom >= 140) {
                setActiveSection(s);
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-sm py-3"
          : "bg-white/60 backdrop-blur-md border-b border-white/40 py-3.5"
      }`}
    >
      {/* Subtle 2px Scroll Progress Bar */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#081b47] via-[#1e4cd6] to-[#2ecc71] transition-all duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center focus:outline-none">
            <BrandLogo variant="dark" />
          </a>

          {/* Center Links (Clean Frosted Glass Pill Container) */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/85 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-slate-200/80 shadow-inner">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`text-xs font-medium px-4 py-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? "bg-[#081b47] text-white shadow-sm font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenBookCall}
              className="bg-[#081b47] hover:bg-[#1e4cd6] text-white font-semibold text-xs tracking-wide px-5 py-2.5 rounded-full transition-all duration-200 shadow-md shadow-blue-950/15 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Book a Call
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={onOpenBookCall}
              className="sm:hidden bg-[#081b47] hover:bg-[#1e4cd6] text-white font-bold text-[11px] px-3.5 py-1.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Book Call
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-2xl border-b border-slate-200 shadow-xl px-4 pt-4 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                className="text-sm font-semibold px-4 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 hover:text-[#081b47] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBookCall();
              }}
              className="w-full bg-[#081b47] hover:bg-[#1e4cd6] text-white font-bold text-xs py-3 rounded-full transition-colors shadow-md shadow-blue-950/15"
            >
              Book a Discovery Call
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
