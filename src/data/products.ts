export interface ProductData {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  heroDescription: string;
  modules: string[];
  deliverables: string[];
  gccCompliance: string;
  keyFeatures: { title: string; desc: string }[];
  relatedCaseStudies: string[];
  metaTitle: string;
  metaDescription: string;
}

export const products: Record<string, ProductData> = {
  financials: {
    id: "financials",
    slug: "oracle-financials",
    title: "Oracle Financials",
    subtitle: "GL, AP, AR, FA, Cash Management & Automated Tax",
    description:
      "Unified chart of accounts, multi-currency financial consolidation, and automated tax compliance engineered for GCC conglomerates.",
    heroDescription:
      "End-to-end Oracle Fusion Cloud Financials implementation covering General Ledger, Accounts Payable, Accounts Receivable, Fixed Assets, Cash Management, and Tax — with deep GCC localization for ZATCA Phase 2 XML clearance, UAE FTA Corporate Tax, and IFRS 16/17 compliance. We architect fast-close ledger structures for multi-entity conglomerates across UAE, KSA, and Qatar, delivering automated bank reconciliation, intercompany eliminations, and real-time CFO visibility.",
    modules: [
      "General Ledger (GL)",
      "Accounts Payable (AP)",
      "Accounts Receivable (AR)",
      "Fixed Assets (FA)",
      "Cash & Tax Management",
    ],
    deliverables: [
      "Fast-close ledger architecture",
      "Automated bank reconciliation",
      "Intercompany matching & eliminations",
      "ZATCA Phase 2 XML e-invoice clearance",
      "UAE FTA Corporate Tax engine configuration",
      "Multi-currency revaluation automation",
    ],
    gccCompliance: "ZATCA Phase 2 XML clearance & UAE FTA Corporate Tax",
    keyFeatures: [
      {
        title: "ZATCA Phase 2 Clearance",
        desc: "Automated e-invoice XML generation, QR code embedding, and real-time clearance with GAZT Fatoora portal for Saudi operations.",
      },
      {
        title: "UAE Corporate Tax Engine",
        desc: "Pre-configured tax rules for the UAE FTA 9% corporate tax regime with automated group relief and free zone exemption handling.",
      },
      {
        title: "Multi-Entity Consolidation",
        desc: "Automated intercompany eliminations, translation adjustments, and minority interest calculations across GCC subsidiaries.",
      },
      {
        title: "Real-Time CFO Dashboards",
        desc: "OTBI-powered executive drill-downs for liquidity, working capital, and revenue recognition with bilingual Arabic/English rendering.",
      },
    ],
    relatedCaseStudies: ["uae-construction", "ksa-healthcare"],
    metaTitle: "Oracle Financials Implementation — ZATCA, UAE Tax & IFRS | SIFRA TECH",
    metaDescription:
      "Expert Oracle Fusion Cloud Financials implementation with ZATCA Phase 2, UAE Corporate Tax, and multi-currency consolidation for GCC enterprises.",
  },
  scm: {
    id: "scm",
    slug: "supply-chain-manufacturing",
    title: "Supply Chain & Manufacturing",
    subtitle:
      "Keep warehouses, sourcing, and shop floors moving in sync without manual stock reconciliations.",
    description:
      "End-to-end supply chain orchestration unifying procurement, warehouse management, logistics, and shop-floor execution.",
    heroDescription:
      "Oracle Fusion Cloud Supply Chain Management implementation covering Procurement, Inventory Management, Warehouse Management (WMS), Order Management, and Manufacturing — engineered for GCC enterprises managing complex multi-site logistics, bonded warehouses, and VAT-compliant cross-border procurement. We deliver automated RFQ scoring, barcode/RFID warehouse automation, and real-time landed cost visibility.",
    modules: ["Procurement", "Inventory & WMS", "Manufacturing", "Order Management"],
    deliverables: [
      "Supplier portal & automated RFQ scoring",
      "Barcode/RFID warehouse automation",
      "Real-time landed cost visibility",
      "GCC Customs-compliant multi-org logistics",
      "Demand-driven MRP and production scheduling",
    ],
    gccCompliance: "GCC Customs & VAT-compliant multi-org logistics",
    keyFeatures: [
      {
        title: "Automated Procurement",
        desc: "Supplier portal with RFQ scoring, automated PO generation, and three-way match validation across multi-entity structures.",
      },
      {
        title: "Warehouse Management (WMS)",
        desc: "Real-time barcode/RFID tracking, pick-pack-ship workflows, and automated cycle counting with lot/serial control.",
      },
      {
        title: "Manufacturing Execution",
        desc: "Shop-floor work order management, BOM costing, production scheduling, and quality inspection integration.",
      },
      {
        title: "GCC Logistics Compliance",
        desc: "Cross-border customs duty calculation, bonded warehouse management, and multi-currency landed cost visibility.",
      },
    ],
    relatedCaseStudies: ["qatar-maritime"],
    metaTitle:
      "Oracle Supply Chain & Manufacturing — Procurement, WMS & MRP | SIFRA TECH",
    metaDescription:
      "Oracle Fusion Cloud SCM implementation with procurement automation, WMS, and manufacturing for GCC enterprises.",
  },
  hcm: {
    id: "hcm",
    slug: "hcm-hrms",
    title: "HCM & HRMS",
    subtitle:
      "Empower HR teams with stress-free UAE WPS, Saudi GOSI payroll, and mobile self-service.",
    description:
      "Modern human capital management engineered around GCC employment laws, localized labor quotas, and employee self-service.",
    heroDescription:
      "Oracle Fusion Cloud HCM implementation covering Core HR, Payroll, Talent Management, Time & Labor, and Employee Self-Service — fully localized for UAE WPS (Wages Protection System) SIF file generation, Saudi GOSI & Nitaqat compliance, Qatar Labor Law, and MOHRE regulatory reporting. We deliver automated payroll processing, mobile ESS/MSS workflows, and end-of-service benefit calculations.",
    modules: [
      "Core HR",
      "UAE WPS & Saudi GOSI",
      "Talent & Leave Management",
      "Time & Labor",
      "Employee Self-Service",
    ],
    deliverables: [
      "Automated Wages Protection System (WPS) SIF generation",
      "Saudi GOSI & Nitaqat rules engine",
      "Mobile ESS/MSS workflows",
      "End-of-service gratuity automation",
      "MOHRE regulatory reporting",
    ],
    gccCompliance: "Compliant with UAE MOHRE, Saudi GOSI & Qatar Labor Law",
    keyFeatures: [
      {
        title: "UAE WPS Payroll",
        desc: "Automated SIF file generation for WPS compliance, including allowance breakdowns, overtime calculations, and bank routing.",
      },
      {
        title: "Saudi GOSI & Nitaqat",
        desc: "Pre-built rules engine for GOSI contribution calculations, Nitaqat Saudization quotas, and Muqeem integration.",
      },
      {
        title: "Mobile Self-Service",
        desc: "ESS/MSS mobile app for leave requests, expense claims, roster approvals, and document uploads — available in Arabic and English.",
      },
      {
        title: "Talent Management",
        desc: "Performance reviews, succession planning, learning management, and onboarding workflows tailored for GCC organizational structures.",
      },
    ],
    relatedCaseStudies: ["dubai-hospitality"],
    metaTitle: "Oracle HCM & HRMS — UAE WPS, GOSI & GCC Payroll | SIFRA TECH",
    metaDescription:
      "Oracle Fusion Cloud HCM with UAE WPS, Saudi GOSI compliance, and mobile ESS for GCC workforce management.",
  },
  middleware: {
    id: "middleware",
    slug: "middleware-oic",
    title: "Middleware - OIC",
    subtitle:
      "Connect Oracle Cloud seamlessly with GCC banks, logistics, and legacy tools via clean APIs.",
    description:
      "High-performance enterprise middleware connecting Oracle ERP with legacy mainframes, third-party logistics, payment gateways, and CRM portals.",
    heroDescription:
      "Oracle Integration Cloud (OIC) implementation covering REST/SOAP API orchestration, event-driven architecture, file-based integrations, and real-time data synchronization — engineered for GCC banking host-to-host payment protocols, logistics provider connectivity, and legacy ERP coexistence. We deliver pre-built integration recipes, automated error handling, and enterprise-grade monitoring.",
    modules: ["Oracle OIC", "REST / SOAP APIs", "Bank Host-to-Host", "File & Event Integration"],
    deliverables: [
      "Pre-built REST/SOAP integration recipes",
      "Real-time event streaming via OCI",
      "Bi-directional bank API sync",
      "Legacy ERP coexistence bridges",
      "Automated error routing & alerting",
    ],
    gccCompliance: "Secure bank host-to-host protocols (FAB, ENBD, Al Rajhi)",
    keyFeatures: [
      {
        title: "Bank Host-to-Host",
        desc: "Pre-built connectors for FAB, Emirates NBD, Al Rajhi, QNB, and other GCC banks — supporting payment initiation, statement retrieval, and direct debit.",
      },
      {
        title: "REST/SOAP Orchestration",
        desc: "Visual integration flows connecting Oracle Cloud with Salesforce, SAP, custom portals, and government e-services platforms.",
      },
      {
        title: "Event-Driven Architecture",
        desc: "Real-time event streaming via OCI for inventory alerts, invoice approvals, and HR onboarding triggers.",
      },
      {
        title: "Legacy Bridge",
        desc: "Coexistence integrations for phased EBS-to-Cloud migrations, maintaining data consistency during parallel-run periods.",
      },
    ],
    relatedCaseStudies: ["qatar-maritime"],
    metaTitle: "Oracle Integration Cloud (OIC) — Banking & API Middleware | SIFRA TECH",
    metaDescription:
      "Oracle OIC middleware for GCC bank host-to-host integrations, REST/SOAP APIs, and legacy ERP connectivity.",
  },
  ppm: {
    id: "ppm",
    slug: "oracle-ppm",
    title: "Oracle PPM (Projects)",
    subtitle:
      "Give project directors live WBS margin control, FIDIC claims tracking, and clean CapEx billing.",
    description:
      "Comprehensive capital expenditure and contracting lifecycle management tailored for Middle East construction and energy.",
    heroDescription:
      "Oracle Project Portfolio Management (PPM) implementation covering Project Costing, Project Billing, Grants Management, and Work Breakdown Structures (WBS) — specifically configured for GCC construction contracting, FIDIC claims management, retention accounting, and earned value analysis. We deliver live cost-to-complete visibility across mega-project portfolios.",
    modules: [
      "Project Costing",
      "FIDIC Billing",
      "WBS Budgets",
      "Earned Value Management",
      "Retention Accounting",
    ],
    deliverables: [
      "Earned Value Analysis (EVA)",
      "Subcontractor claims approval workflows",
      "Multi-phase WBS cost trees",
      "FIDIC IPC & retention automation",
      "Project margin forecasting dashboards",
    ],
    gccCompliance: "FIDIC contracting & percentage-of-completion (PoC) accounting",
    keyFeatures: [
      {
        title: "WBS Cost Control",
        desc: "Real-time cost-to-complete visibility across multi-tier WBS structures with automated budget variance alerts.",
      },
      {
        title: "FIDIC Claims Management",
        desc: "Automated Interim Payment Certificate (IPC) workflows, retention release tracking, and subcontractor variation order management.",
      },
      {
        title: "Earned Value Analysis",
        desc: "CPI/SPI dashboards, estimate-at-completion forecasting, and schedule performance reporting for project governance boards.",
      },
      {
        title: "CapEx Billing",
        desc: "Percentage-of-completion revenue recognition, milestone billing automation, and project-to-asset capitalization flows.",
      },
    ],
    relatedCaseStudies: ["uae-construction"],
    metaTitle: "Oracle PPM — FIDIC Claims, WBS Costing & CapEx | SIFRA TECH",
    metaDescription:
      "Oracle PPM for GCC construction and energy — FIDIC claims, WBS budgeting, and earned value management.",
  },
  reports: {
    id: "reports",
    slug: "reports-analytics",
    title: "Reports & Analytics",
    subtitle: "OTBI, BI Publisher, Power BI & Executive Dashboards",
    description:
      "Executive business intelligence turning ERP transactional data into real-time decision support, automated regulatory bursting, and KPI dashboards.",
    heroDescription:
      "Oracle BI implementation covering OTBI Subject Areas, BI Publisher (BIP), Oracle Analytics Cloud, and Power BI integration — delivering bilingual Arabic/English executive dashboards, automated regulatory report bursting, and real-time KPI visualization for GCC enterprises. We architect CFO drill-down consoles, compliance reporting packages, and self-service analytics portals.",
    modules: [
      "OTBI Subject Areas",
      "BI Publisher (BIP)",
      "Power BI Integration",
      "Oracle Analytics Cloud",
      "Enterprise KPI Dashboards",
    ],
    deliverables: [
      "Bilingual Arabic/English tax invoices and PO prints",
      "CFO executive liquidity drill-downs",
      "Automated daily report delivery",
      "IFRS-compliant statutory reporting packages",
      "Self-service analytics training",
    ],
    gccCompliance: "Bilingual IFRS-compliant reporting & Arabic font rendering",
    keyFeatures: [
      {
        title: "OTBI Analytics",
        desc: "Pre-built subject areas for Financials, SCM, HCM, and Projects with custom KPI calculations and drill-down paths.",
      },
      {
        title: "BI Publisher Reports",
        desc: "Bilingual Arabic/English templates for tax invoices, purchase orders, payment advices, and statutory filings with automated bursting.",
      },
      {
        title: "Power BI Integration",
        desc: "Direct connectivity between Oracle Cloud data and Power BI dashboards for executive presentations and board reporting.",
      },
      {
        title: "Regulatory Compliance",
        desc: "Automated generation and distribution of ZATCA, VAT, and IFRS reporting packages with audit-ready data lineage.",
      },
    ],
    relatedCaseStudies: ["uae-construction", "ksa-healthcare"],
    metaTitle: "Oracle OTBI, BI Publisher & Power BI — Analytics | SIFRA TECH",
    metaDescription:
      "Oracle analytics with OTBI, BI Publisher, and Power BI for bilingual GCC enterprise reporting and dashboards.",
  },
  vbcs: {
    id: "vbcs",
    slug: "vbcs-redwood",
    title: "VBCS & Redwood",
    subtitle:
      "Craft modern, upgrade-safe portals and bilingual mobile apps tailored to your teams.",
    description:
      "Extending Oracle Cloud seamlessly with modern Redwood-aligned custom applications, external supplier portals, and mobile-first UIs.",
    heroDescription:
      "Oracle Visual Builder Cloud Service (VBCS) and Redwood UX implementation covering custom cloud extensions, supplier/vendor portals, mobile-first applications, and RTL Arabic interfaces — built to be upgrade-safe and aligned with Oracle's Redwood design language. We deliver low-code business extensions, self-service workflows, and responsive PWAs.",
    modules: [
      "Visual Builder (VBCS)",
      "Redwood UX Design",
      "RTL Arabic Applications",
      "Mobile PWAs",
    ],
    deliverables: [
      "Low-code business extensions",
      "Supplier registration workflows",
      "Zero-break cloud upgrades",
      "RTL Arabic responsive interfaces",
      "Mobile-first field inspection apps",
    ],
    gccCompliance: "Responsive mobile experience with full RTL Arabic layout",
    keyFeatures: [
      {
        title: "Redwood UX Extensions",
        desc: "Custom pages and flows built with Oracle's Redwood design system, ensuring visual consistency and upgrade safety across quarterly patches.",
      },
      {
        title: "Supplier Portals",
        desc: "Self-service vendor registration, RFQ response, invoice submission, and payment status tracking portals — with Arabic/English toggle.",
      },
      {
        title: "Mobile Field Apps",
        desc: "Progressive web applications for site inspections, inventory counts, timesheet entry, and approval workflows — optimized for offline use.",
      },
      {
        title: "RTL Arabic Support",
        desc: "Full right-to-left layout support with Arabic typography, date formatting, and cultural localization for GCC user adoption.",
      },
    ],
    relatedCaseStudies: ["qatar-maritime", "dubai-hospitality"],
    metaTitle: "Oracle VBCS & Redwood UX — Custom Portals & RTL Arabic | SIFRA TECH",
    metaDescription:
      "Oracle VBCS and Redwood UX custom extensions with RTL Arabic support for GCC enterprise portals and mobile apps.",
  },
};

export const productSlugs = Object.values(products).map((p) => p.slug);
export const getProductBySlug = (slug: string) =>
  Object.values(products).find((p) => p.slug === slug);
