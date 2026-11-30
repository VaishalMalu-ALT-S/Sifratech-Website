"use client";

import React, { useState, useEffect } from "react";
import { BrandLogo } from "./BrandLogo";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";

interface NavbarProps {
  onOpenBookCall: () => void;
}

export function Navbar({ onOpenBookCall }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("what-we-offer");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const navItems = [
    {
      label: "What We Offer",
      href: "#what-we-offer",
      id: "what-we-offer",
      hasMega: true,
      subItems: [
        { title: "Oracle Fusion Cloud", desc: "ERP, HCM & SCM multi-country enterprise deployment" },
        { title: "Oracle E-Business Suite", desc: "EBS 12.1 / 12.2 modernization & zero-downtime upgrades" },
        { title: "Middleware & OIC", desc: "Clean REST/SOAP APIs, banking & GCC regulatory hubs" },
        { title: "VBCS & Redwood UX", desc: "Bespoke executive portals & custom cloud extensions" },
      ],
    },
    {
      label: "Industries",
      href: "#industries",
      id: "industries",
      hasMega: true,
      subItems: [
        { title: "Construction & Contracting", desc: "Project WBS costing, FIDIC subcontract claims & retentions" },
        { title: "Healthcare & Life Sciences", desc: "ZATCA Phase 2 clearance, clinical stock & MOHRE payroll" },
        { title: "Maritime & Port Logistics", desc: "Live port dispatch, CapEx drydocking & multi-currency GL" },
        { title: "Hospitality & Multi-Entity", desc: "Unified group financials, 24/7 POS sync & UAE WPS" },
      ],
    },
    { label: "Case Studies", href: "#case-studies", id: "case-studies" },
    { label: "AI Solutions", href: "#ai-solutions", id: "ai-solutions" },
    { label: "Insights", href: "#events-blogs", id: "events-blogs" },
    { label: "Careers", href: "#career", id: "career" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveSection(id);
    setMobileMenuOpen(false);
    setOpenDropdown(null);

    const target = document.getElementById(id);
    if (target) {
      const yOffset = -76;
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
          setIsScrolled(scrollY > 15);

          const sections = ["what-we-offer", "industries", "case-studies", "ai-solutions"];
          for (const s of sections) {
            const el = document.getElementById(s);
            if (el) {
              const rect = el.getBoundingClientRect();
              if (rect.top <= 260 && rect.bottom >= 140) {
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs py-3.5"
          : "bg-white/80 backdrop-blur-sm border-b border-slate-200/50 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: SIFRA TECH brand mark */}
          <a href="#" className="flex items-center focus:outline-none">
            <BrandLogo variant="dark" />
          </a>

          {/* Center: Clean Modern Single-Row Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              const isDropdownOpen = openDropdown === item.id;

              if (item.hasMega && item.subItems) {
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.id)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`text-[13px] font-semibold transition-colors flex items-center gap-1.5 py-1 ${
                        isActive || isDropdownOpen
                          ? "text-[#081b47]"
                          : "text-slate-600 hover:text-[#081b47]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isDropdownOpen ? "rotate-180 text-[#1e4cd6]" : "text-slate-400"
                        }`}
                      />
                    </a>

                    {/* Clean Dropdown Mega Panel */}
                    {isDropdownOpen && (
                      <div className="absolute top-full -left-4 w-80 pt-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                        <div className="bg-white rounded-2xl shadow-xl border border-slate-200/90 p-3 space-y-1">
                          {item.subItems.map((sub, sIdx) => (
                            <a
                              key={sIdx}
                              href={item.href}
                              onClick={(e) => handleNavClick(e, item.id)}
                              className="group block p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                            >
                              <div className="text-xs font-bold text-[#081b47] group-hover:text-[#1e4cd6] flex items-center justify-between">
                                <span>{sub.title}</span>
                                <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#1e4cd6]" />
                              </div>
                              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                                {sub.desc}
                              </p>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`text-[13px] font-semibold transition-colors py-1 ${
                    isActive
                      ? "text-[#081b47]"
                      : "text-slate-600 hover:text-[#081b47]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Primary Call CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenBookCall}
              className="bg-[#081b47] hover:bg-[#1e4cd6] text-white font-semibold text-xs tracking-wide px-5 py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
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

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-2xl border-b border-slate-200 shadow-xl px-4 pt-4 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-1">
            {navItems.map((link) => (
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
