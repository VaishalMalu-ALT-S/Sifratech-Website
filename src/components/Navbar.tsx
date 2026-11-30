"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";

interface NavbarProps {
  onOpenBookCall?: () => void;
}

export function Navbar({ onOpenBookCall }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  const navItems = [
    {
      label: "What We Offer",
      href: "/what-we-offer",
      anchorId: "what-we-offer",
      hasMega: true,
      subItems: [
        {
          title: "Oracle Fusion Cloud",
          desc: "ERP, HCM & SCM multi-country enterprise deployment",
          href: "/what-we-offer/oracle-financials",
        },
        {
          title: "Oracle E-Business Suite",
          desc: "EBS 12.1 / 12.2 modernization & zero-downtime upgrades",
          href: "/what-we-offer/supply-chain-manufacturing",
        },
        {
          title: "Middleware & OIC",
          desc: "Clean REST/SOAP APIs, banking & GCC regulatory hubs",
          href: "/what-we-offer/middleware-oic",
        },
        {
          title: "VBCS & Redwood UX",
          desc: "Bespoke executive portals & custom cloud extensions",
          href: "/what-we-offer/vbcs-redwood",
        },
      ],
    },
    {
      label: "Industries",
      href: "/industries",
      anchorId: "industries",
      hasMega: true,
      subItems: [
        {
          title: "Construction & Contracting",
          desc: "Project WBS costing, FIDIC subcontract claims & retentions",
          href: "/industries/construction-engineering",
        },
        {
          title: "Healthcare & Life Sciences",
          desc: "ZATCA Phase 2 clearance, clinical stock & MOHRE payroll",
          href: "/industries/healthcare-medical",
        },
        {
          title: "Maritime & Port Logistics",
          desc: "Live port dispatch, CapEx drydocking & multi-currency GL",
          href: "/industries/marine",
        },
        {
          title: "Hospitality & Multi-Entity",
          desc: "Unified group financials, 24/7 POS sync & UAE WPS",
          href: "/industries/hospitality",
        },
      ],
    },
    {
      label: "Case Studies",
      href: "/case-studies",
      anchorId: "case-studies",
    },
    {
      label: "AI Solutions",
      href: "/ai-solutions",
      anchorId: "ai-solutions",
    },
    {
      label: "Insights",
      href: "/insights",
      anchorId: "events-blogs",
    },
    {
      label: "Careers",
      href: "/careers",
      anchorId: "career",
    },
  ];

  const handleNavClick = (e: React.MouseEvent, item: typeof navItems[0]) => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);

    if (isHome && item.anchorId) {
      const target = document.getElementById(item.anchorId);
      if (target) {
        e.preventDefault();
        const yOffset = -76;
        const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleBookClick = () => {
    if (onOpenBookCall) {
      onOpenBookCall();
    } else {
      window.location.href = "/book-a-call";
    }
  };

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
          <Link href="/" className="flex items-center focus:outline-none">
            <BrandLogo variant="dark" />
          </Link>

          {/* Center: Modern Single-Row Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive =
                (pathname === item.href) ||
                (item.href !== "/" && pathname.startsWith(item.href));
              const isDropdownOpen = openDropdown === item.label;

              if (item.hasMega && item.subItems) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item)}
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
                    </Link>

                    {/* Mega Dropdown Panel */}
                    {isDropdownOpen && (
                      <div className="absolute top-full -left-4 w-84 pt-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                        <div className="bg-white rounded-2xl shadow-xl border border-slate-200/90 p-3 space-y-1">
                          {item.subItems.map((sub, sIdx) => (
                            <Link
                              key={sIdx}
                              href={sub.href}
                              onClick={() => setOpenDropdown(null)}
                              className="group block p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                            >
                              <div className="text-xs font-bold text-[#081b47] group-hover:text-[#1e4cd6] flex items-center justify-between">
                                <span>{sub.title}</span>
                                <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#1e4cd6]" />
                              </div>
                              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                                {sub.desc}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`text-[13px] font-semibold transition-colors py-1 ${
                    isActive
                      ? "text-[#081b47] border-b-2 border-[#1e4cd6]"
                      : "text-slate-600 hover:text-[#081b47]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Primary Call CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={handleBookClick}
              className="bg-[#081b47] hover:bg-[#1e4cd6] text-white font-semibold text-xs tracking-wide px-5 py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Book a Call
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={handleBookClick}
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
              <Link
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className="text-sm font-semibold px-4 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 hover:text-[#081b47] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleBookClick();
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
