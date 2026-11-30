"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface OracleProductItem {
  id: string;
  slug?: string;
  title: string;
  subtitle: string;
  description: string;
  modules: string[];
  deliverables: string[];
  bgImage: string;
  icon: React.ReactNode;
  gccCompliance?: string;
}

interface OracleProductsSectionProps {
  onSelectProduct: (product: OracleProductItem) => void;
  onRequestWalkthrough: (moduleName: string) => void;
}

export const AntigravityIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" {...props}>
    <path fill="currentColor" d="M12.006 3.02q1.736-.02 2.682 1.303q.945 1.323 1.648 2.985q.612 1.46 1.212 3.288q.6 1.829 1.256 3.683q.65 1.779 1.387 3.342q.736 1.564 1.703 2.643q.123.148.118.323t-.13.284q-.142.129-.31.135t-.31-.117q-1.745-1.627-2.933-3.434q-1.189-1.807-2.296-3.02q-.85-.95-1.823-1.51q-.972-.56-2.204-.54q-1.233-.02-2.205.54t-1.822 1.51q-1.108 1.213-2.296 3.02T2.75 20.889q-.14.123-.31.117t-.311-.135q-.123-.11-.129-.284t.117-.323q.967-1.06 1.704-2.633t1.387-3.352q.655-1.854 1.255-3.683t1.212-3.288q.704-1.662 1.649-2.985t2.682-1.304"/>
  </svg>
);

export function OracleProductsSection({
  onSelectProduct,
}: OracleProductsSectionProps) {
  const [activeTab, setActiveTab] = useState<"products" | "expertise">("products");

  const makeIcon = (d: string) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );

  const products: Record<string, OracleProductItem> = {
    financials: {
      id: "financials",
      slug: "oracle-financials",
      title: "Oracle Financials",
      subtitle: "GL, AP, AR, FA, Cash Management & Automated Tax",
      description: "Unified chart of accounts, multi-currency financial consolidation, and automated tax compliance engineered for GCC conglomerates.",
      modules: ["General Ledger (GL)", "Accounts Payable (AP)", "Accounts Receivable (AR)", "Fixed Assets (FA)", "Cash & Tax Management"],
      deliverables: ["Fast-close ledger architecture", "Automated bank reconciliation", "Intercompany matching & eliminations"],
      bgImage: "/assets/cards/finance.png",
      icon: makeIcon("M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"),
      gccCompliance: "ZATCA Phase 2 XML clearance & UAE FTA Corporate Tax",
    },
    scm: {
      id: "scm",
      slug: "supply-chain-manufacturing",
      title: "Supply Chain & Manufacturing",
      subtitle: "Keep warehouses, sourcing, and shop floors moving in sync without manual stock reconciliations.",
      description: "End-to-end supply chain orchestration unifying procurement, warehouse management, logistics, and shop-floor execution.",
      modules: ["Procurement", "Inventory & WMS", "Manufacturing"],
      deliverables: ["Supplier portal & automated RFQ scoring", "Barcode/RFID warehouse automation", "Real-time landed cost visibility"],
      bgImage: "/assets/cards/square-01.png",
      icon: (
        <div className="relative w-14 h-14 shrink-0 group-hover:scale-105 transition-transform duration-300">
          <Image
            src="/assets/icons/scm-3d.jpg"
            alt="Supply Chain 3D"
            fill
            sizes="56px"
            className="object-contain mix-blend-multiply"
          />
        </div>
      ),
      gccCompliance: "GCC Customs & VAT-compliant multi-org logistics",
    },
    hcm: {
      id: "hcm",
      slug: "hcm-hrms",
      title: "HCM & HRMS",
      subtitle: "Empower HR teams with stress-free UAE WPS, Saudi GOSI payroll, and mobile self-service.",
      description: "Modern human capital management engineered around GCC employment laws, localized labor quotas, and employee self-service.",
      modules: ["Core HR", "UAE WPS & GOSI", "Talent & Leave"],
      deliverables: ["Automated Wages Protection System (WPS) SIF generation", "Saudi GOSI & Nitaqat rules engine", "Mobile ESS/MSS workflows"],
      bgImage: "/assets/cards/briefcase.png",
      icon: (
        <div className="relative w-14 h-14 shrink-0 group-hover:scale-105 transition-transform duration-300">
          <Image
            src="/assets/cards/briefcase.png"
            alt="HCM & HRMS 3D"
            fill
            sizes="56px"
            className="object-contain drop-shadow-md"
          />
        </div>
      ),
      gccCompliance: "Compliant with UAE MOHRE, Saudi GOSI & Qatar Labor Law",
    },
    reports: {
      id: "reports",
      slug: "reports-analytics",
      title: "Reports & Analytics",
      subtitle: "OTBI, BI Publisher, Power BI & Executive Dashboards",
      description: "Executive business intelligence turning ERP transactional data into real-time decision support, automated regulatory bursting, and KPI dashboards.",
      modules: ["OTBI Subject Areas", "BI Publisher (BIP)", "Power BI Integration", "Enterprise Performance Reports", "Data Visualizations"],
      deliverables: ["Bilingual Arabic/English tax invoices and PO prints", "CFO executive liquidity drill-downs", "Automated daily report delivery"],
      bgImage: "/assets/ai/ai-cube.png",
      icon: makeIcon("M3 3v18h18M18 17V9M13 17V5M8 17v-3"),
      gccCompliance: "Bilingual IFRS-compliant reporting & Arabic font rendering",
    },
    middleware: {
      id: "middleware",
      slug: "middleware-oic",
      title: "Middleware - OIC",
      subtitle: "Connect Oracle Cloud seamlessly with GCC banks, logistics, and legacy tools via clean APIs.",
      description: "High-performance enterprise middleware connecting Oracle ERP with legacy mainframes, third-party logistics, payment gateways, and CRM portals.",
      modules: ["Oracle OIC", "REST / SOAP", "Bank Host-to-Host"],
      deliverables: ["Pre-built REST/SOAP integration recipes", "Real-time event streaming via OCI", "Bi-directional bank API sync"],
      bgImage: "/assets/cards/square-03.png",
      icon: (
        <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0 drop-shadow-md group-hover:scale-105 transition-transform duration-300">
          <defs>
            <linearGradient id="oicCloud" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="50%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#1e40af" />
            </linearGradient>
            <linearGradient id="oicSphere" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#93c5fd" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id="oicSilver" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="50%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>
          {/* 3D Cloud Body */}
          <path d="M46 42H18c-6.6 0-12-5.4-12-12 0-5.8 4.1-10.6 9.6-11.7C17.4 11.8 23.4 7 30.5 7c8.6 0 15.5 6.9 15.5 15.5 0 .6 0 1.2-.1 1.8 5.2 1.1 9.1 5.7 9.1 11.2 0 6.4-5.1 6.5-9 6.5z" fill="url(#oicCloud)" stroke="#bfdbfe" strokeWidth="1.5" />
          {/* Specular Glass Highlight */}
          <path d="M18 22c2-6 7.5-10.5 13-10.5 4.2 0 8 2.2 10.2 5.5" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
          {/* Metallic Connector Ring */}
          <path d="M20 46h24" stroke="url(#oicSilver)" strokeWidth="3.5" strokeLinecap="round" />
          {/* 3D API Node Spheres */}
          <circle cx="18" cy="46" r="6" fill="url(#oicSphere)" stroke="#ffffff" strokeWidth="1.2" />
          <circle cx="32" cy="46" r="7" fill="url(#oicSphere)" stroke="#ffffff" strokeWidth="1.2" />
          <circle cx="46" cy="46" r="6" fill="url(#oicSphere)" stroke="#ffffff" strokeWidth="1.2" />
        </svg>
      ),
      gccCompliance: "Secure bank host-to-host protocols (FAB, ENBD, Al Rajhi)",
    },
    ppm: {
      id: "ppm",
      slug: "oracle-ppm",
      title: "Oracle PPM (Projects)",
      subtitle: "Give project directors live WBS margin control, FIDIC claims tracking, and clean CapEx billing.",
      description: "Comprehensive capital expenditure and contracting lifecycle management tailored for Middle East construction and energy.",
      modules: ["Project Costing", "FIDIC Billing", "WBS Budgets"],
      deliverables: ["Earned Value Analysis (EVA)", "Subcontractor claims approval", "Multi-phase WBS cost trees"],
      bgImage: "/assets/cards/square-02.png",
      icon: (
        <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0 drop-shadow-md group-hover:scale-105 transition-transform duration-300">
          <defs>
            <linearGradient id="ppmBoard" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#eff6ff" />
              <stop offset="55%" stopColor="#bfdbfe" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            <linearGradient id="ppmBar1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id="ppmBar2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          {/* Back Shadow Plate */}
          <rect x="14" y="12" width="40" height="44" rx="8" fill="#1e3a8a" opacity="0.25" />
          {/* Main Glass Board */}
          <rect x="10" y="9" width="40" height="44" rx="8" fill="url(#ppmBoard)" stroke="#ffffff" strokeWidth="1.8" />
          {/* Silver Top Clip */}
          <rect x="22" y="5" width="16" height="7" rx="3.5" fill="#cbd5e1" stroke="#ffffff" strokeWidth="1" />
          {/* 3D Project Gantt Bars */}
          <rect x="16" y="20" width="22" height="6" rx="3" fill="url(#ppmBar1)" />
          <rect x="20" y="30" width="24" height="6" rx="3" fill="url(#ppmBar2)" />
          <rect x="16" y="40" width="16" height="6" rx="3" fill="url(#ppmBar1)" opacity="0.85" />
          {/* Highlight Accent */}
          <path d="M14 14h16" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
        </svg>
      ),
      gccCompliance: "FIDIC contracting & percentage-of-completion (PoC) accounting",
    },
    vbcs: {
      id: "vbcs",
      slug: "vbcs-redwood",
      title: "VBCS & Redwood",
      subtitle: "Craft modern, upgrade-safe portals and bilingual mobile apps tailored to your teams.",
      description: "Extending Oracle Cloud seamlessly with modern Redwood-aligned custom applications, external supplier portals, and mobile-first UIs.",
      modules: ["Visual Builder", "Redwood UX", "RTL Arabic Apps"],
      deliverables: ["Low-code business extensions", "Supplier registration workflows", "Zero-break cloud upgrades"],
      bgImage: "/assets/cards/square-04.png",
      icon: (
        <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0 drop-shadow-md group-hover:scale-105 transition-transform duration-300">
          <defs>
            <linearGradient id="vbcsLayer1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e40af" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="vbcsLayer2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
            <linearGradient id="vbcsLayer3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#dbeafe" />
            </linearGradient>
          </defs>
          {/* Isometric Stacked Glass UI Layers */}
          <path d="M32 34L54 44 32 54 10 44z" fill="url(#vbcsLayer1)" stroke="#93c5fd" strokeWidth="1" />
          <path d="M32 23L54 33 32 43 10 33z" fill="url(#vbcsLayer2)" stroke="#dbeafe" strokeWidth="1.2" opacity="0.92" />
          <path d="M32 12L54 22 32 32 10 22z" fill="url(#vbcsLayer3)" stroke="#ffffff" strokeWidth="1.5" />
          {/* Center Glowing Accent Dot */}
          <ellipse cx="32" cy="22" rx="6" ry="3" fill="#2563eb" opacity="0.85" />
        </svg>
      ),
      gccCompliance: "Responsive mobile experience with full RTL Arabic layout",
    },
  };

  const expertiseAreas = [
    {
      title: "Core ERP Architecture",
      desc: "Multi-org structure, Global CoA, Intercompany balancing, Subledger accounting.",
      points: ["Historical balance cleansing", "Subledger mapping rules", "Parallel-run validation testing"],
    },
    {
      title: "Cloud Migration & Upgrade",
      desc: "EBS 12.1/12.2 to Fusion Cloud, zero-downtime cutovers, automated data sanitization.",
      points: ["Automated schema extractors", "Data integrity validation", "Phased go-live cutover runbooks"],
    },
    {
      title: "GCC Tax & Regulatory Compliance",
      desc: "ZATCA Phase 2 Fatoora, UAE Corporate Tax, IFRS 16/17, WPS Payroll & GOSI.",
      points: ["Automated QR & XML clearance", "Localized statutory reports", "Audit-ready general ledgers"],
    },
    {
      title: "Integration & Middleware",
      desc: "Oracle Integration Cloud (OIC), REST/SOAP API orchestration, Host-to-Host banking.",
      points: ["Real-time bank feeds", "Third-party logistics sync", "Legacy ERP coexistence bridges"],
    },
    {
      title: "Redwood UX & Custom VBCS",
      desc: "Modern responsive apps, extension layer, role-based workflows matching Oracle JET.",
      points: ["Custom self-service portals", "Supplier onboarding flows", "Field inspection mobile PWAs"],
    },
    {
      title: "Performance Tuning & Support",
      desc: "SLA-backed functional and technical support teams stationed in Dubai, Riyadh, and Doha.",
      points: ["SQL query optimization", "Concurrent manager tuning", "Quarterly Oracle update impact testing"],
    },
  ];

  return (
    <section id="what-we-offer" className="py-24 lg:py-28 bg-white relative overflow-hidden">
      {/* Subtle 090 Stippled Blue Wave Background */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <Image
          src="/assets/090/bg_0925.jpg"
          alt="Ambient texture"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header + Segmented Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block bg-blue-50 text-[#1e4cd6] border border-blue-200/70 text-[11px] font-bold tracking-wider uppercase px-3.5 py-1 rounded-full">
              Oracle Cloud & EBS Suite
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Oracle Products & Module Expertise.
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Modern, scalable Oracle Fusion Cloud and E-Business Suite modules tailored for GCC enterprise finance, supply chain, workforce, and analytics.
            </p>
          </div>

          {/* Interactive Segmented Tabs */}
          <div className="inline-flex p-1.5 rounded-full bg-slate-100/90 border border-slate-200/80 shadow-inner self-start lg:self-auto select-none shrink-0">
            <button
              onClick={() => setActiveTab("products")}
              className={`text-xs sm:text-sm font-semibold px-6 py-2 rounded-full transition-all duration-300 ${
                activeTab === "products"
                  ? "bg-[#081b47] text-white shadow-md shadow-blue-950/20"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Oracle Products
            </button>
            <button
              onClick={() => setActiveTab("expertise")}
              className={`text-xs sm:text-sm font-semibold px-6 py-2 rounded-full transition-all duration-300 ${
                activeTab === "expertise"
                  ? "bg-[#081b47] text-white shadow-md shadow-blue-950/20"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Module Expertise
            </button>
          </div>
        </div>

        {/* TAB 1: Modern Light Enterprise Bento Grid with Authentic 3D Visuals */}
        {activeTab === "products" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* LEFT 8 COLUMNS: Featured Financials + Core Modules */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Featured Wide Card: Oracle Financials with 090 Glass Ribbon & 3D Finance Render */}
              <div
                onClick={() => onSelectProduct(products.financials)}
                className="sm:col-span-2 group relative rounded-3xl p-6 sm:p-8 overflow-hidden cursor-pointer bg-[#f2f7ff] border border-blue-200/80 shadow-sm hover:shadow-xl hover:shadow-blue-900/10 hover:border-blue-300 transition-all duration-300 hover:-translate-y-0.5 flex flex-col sm:flex-row items-center justify-between gap-6"
              >
                <Image
                  src="/assets/090/shutterstock_2383785075.jpg"
                  alt="Financials Glass Backdrop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 700px"
                  className="object-cover opacity-45 pointer-events-none"
                />
                <div className="space-y-3 max-w-md relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-blue-200/60 text-[11px] font-semibold text-[#1e4cd6] shadow-xs">
                    <span>Core Financial Suite</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    {products.financials.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {products.financials.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {["GL & AP/AR", "Fixed Assets", "ZATCA Phase 2", "UAE FTA Tax"].map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white/80 text-slate-700 border border-blue-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/what-we-offer/${products.financials.slug}`}
                    onClick={(e) => e.stopPropagation()}
                    className="pt-2 inline-flex items-center gap-2 text-xs font-bold text-[#081b47] group-hover:text-[#1e4cd6] transition-colors"
                  >
                    <span>Explore Financials Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>

                {/* 3D Finance Asset */}
                <div className="relative w-44 h-48 sm:w-52 sm:h-56 shrink-0 group-hover:scale-105 transition-transform duration-500">
                  <Image
                    src="/assets/cards/finance.png"
                    alt="Oracle Financials 3D Analytics"
                    fill
                    sizes="220px"
                    className="object-contain drop-shadow-xl"
                  />
                </div>
              </div>

              {/* 4 Humanized Module Cards: SCM, HCM, Middleware, PPM */}
              {[
                {
                  product: products.scm,
                  badge: "Logistics & WMS",
                  leadName: "Omar Khalid",
                  leadImage: "/assets/team/omar_khalid.jpg",
                },
                {
                  product: products.hcm,
                  badge: "GCC Payroll & HR",
                  leadName: "Amelia Carter",
                  leadImage: "/assets/team/amelia_carter.jpg",
                },
                {
                  product: products.middleware,
                  badge: "Bank & API Sync",
                  leadName: "Emma Cooper",
                  leadImage: "/assets/team/emma_cooper.jpg",
                },
                {
                  product: products.ppm,
                  badge: "FIDIC & Projects",
                  leadName: "Harvey Specter",
                  leadImage: "/assets/team/harvey_specter.jpg",
                },
              ].map(({ product, badge, leadName, leadImage }) => (
                <div
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  className="group rounded-3xl p-6 bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:shadow-blue-950/5 hover:border-blue-300 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3.5">
                    {/* Top Row: Floating 3D Icon + Practice Badge */}
                    <div className="flex items-center justify-between gap-2">
                      {product.icon}
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-[#1e4cd6] transition-colors">
                        {badge}
                      </span>
                    </div>

                    {/* Title & Humanized Outcome Copy */}
                    <div className="space-y-1.5">
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight group-hover:text-[#081b47]">
                        {product.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {product.subtitle}
                      </p>
                    </div>

                    {/* Clean Capability Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {product.modules.map((mod) => (
                        <span
                          key={mod}
                          className="text-[11px] font-medium px-2.5 py-0.5 rounded-lg bg-slate-50 text-slate-700 border border-slate-200/70"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Humanized Practice Lead Footer */}
                  <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="relative w-6 h-6 rounded-full overflow-hidden border border-slate-200 shrink-0">
                        <Image
                          src={leadImage}
                          alt={leadName}
                          fill
                          sizes="24px"
                          className="object-cover object-top"
                        />
                      </div>
                      <span className="text-[11px] font-medium text-slate-500 truncate">
                        Lead: <strong className="text-slate-800">{leadName}</strong>
                      </span>
                    </div>

                    <Link
                      href={`/what-we-offer/${product.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1e4cd6] hover:text-[#081b47] shrink-0"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT 4 COLUMNS: Tall Feature Card (Reports & Analytics) + VBCS & Redwood */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              {/* Tall Reports & Analytics Showcase Card */}
              <div
                onClick={() => onSelectProduct(products.reports)}
                className="group relative flex-1 rounded-3xl p-6 sm:p-7 overflow-hidden cursor-pointer bg-gradient-to-b from-[#081c4a] via-[#061538] to-[#040d24] text-white border border-blue-500/25 shadow-xl shadow-blue-950/15 hover:shadow-2xl hover:border-blue-400/50 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <Image
                  src="/assets/090/shutterstock_2709334863.jpg"
                  alt="Analytics 3D Backdrop"
                  fill
                  sizes="400px"
                  className="object-cover opacity-30 mix-blend-screen pointer-events-none"
                />
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />

                <div className="relative z-10 space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-[11px] font-semibold text-sky-200">
                    Real-Time Intelligence
                  </span>
                  <h3 className="text-xl font-extrabold text-white tracking-tight">
                    {products.reports.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {products.reports.subtitle}. Bilingual IFRS reporting & executive liquidity insights.
                  </p>
                </div>

                {/* 3D AI/Analytics Cube Visual */}
                <div className="relative z-10 my-6 flex items-center justify-center">
                  <div className="relative w-44 h-44 group-hover:scale-105 transition-transform duration-500">
                    <Image
                      src="/assets/ai/ai-cube.png"
                      alt="Oracle Analytics & BI Cube"
                      fill
                      sizes="180px"
                      className="object-contain drop-shadow-[0_16px_32px_rgba(56,189,248,0.28)]"
                    />
                  </div>
                </div>

                <Link
                  href={`/what-we-offer/${products.reports.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-sky-300 group-hover:text-white transition-colors"
                >
                  <span>Explore OTBI & Power BI</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              {/* VBCS & Redwood Card */}
              <div
                onClick={() => onSelectProduct(products.vbcs)}
                className="group rounded-3xl p-6 bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:shadow-blue-950/5 hover:border-blue-300 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    {products.vbcs.icon}
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-[#1e4cd6] transition-colors">
                      Redwood UX
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-slate-900 tracking-tight">
                      {products.vbcs.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {products.vbcs.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {products.vbcs.modules.map((mod) => (
                      <span
                        key={mod}
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-lg bg-slate-50 text-slate-700 border border-slate-200/70"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/what-we-offer/${products.vbcs.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#1e4cd6] hover:text-[#081b47] transition-colors"
                >
                  <span>Explore Redwood Extensions</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Module Expertise Matrix */}
        {activeTab === "expertise" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-in fade-in duration-300">
            {expertiseAreas.map((exp, index) => (
              <div
                key={index}
                className="rounded-3xl p-6 bg-gradient-to-br from-white to-[#f6f9ff] border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <h3 className="font-bold text-slate-900 text-base leading-snug">
                    {exp.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {exp.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                  {exp.points.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1e4cd6] shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
