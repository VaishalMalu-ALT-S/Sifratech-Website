export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: "ERP" | "HCM" | "SCM" | "AI" | "Compliance";
  region: "UAE" | "KSA" | "Qatar" | "GCC";
  readTime: string;
  publishDate: string;
  author: {
    name: string;
    role: string;
    image: string;
  };
  content: string[];
  tags: string[];
}

export const insightsArticles: InsightArticle[] = [
  {
    id: "insight-01",
    slug: "zatca-phase-2-oracle-erp-integration-guide",
    title: "Navigating ZATCA Phase 2 E-Invoicing on Oracle Cloud: Technical Architecture & Best Practices",
    excerpt: "A deep technical breakdown of integrating Oracle Fusion Financials with KSA ZATCA Fatoora clearance portal via OIC, covering XML schema generation, cryptographic stamping, and QR validation.",
    category: "Compliance",
    region: "KSA",
    readTime: "7 min read",
    publishDate: "November 2026",
    author: {
      name: "Sarah Williams",
      role: "Finance & ZATCA Lead Architect",
      image: "/assets/team/sarah_williams.jpg",
    },
    tags: ["ZATCA Phase 2", "Oracle Financials", "OIC Middleware", "KSA Compliance"],
    content: [
      "The Saudi Zakat, Tax and Customs Authority (ZATCA) Phase 2 integration mandate requires real-time cryptographic stamping and XML clearance before tax invoices can be legally issued.",
      "In this technical guide, our enterprise architects break down how to configure Oracle Fusion Financials alongside Oracle Integration Cloud (OIC) to achieve automated, sub-second API clearance without disrupting peak transaction volumes.",
      "Key topics include automated UBL 2.1 XML schema transformation, cryptographic compliance device (CSID) management, and handling asynchronous ZATCA clearance callbacks with zero data drift in the general ledger."
    ],
  },
  {
    id: "insight-02",
    slug: "uae-corporate-tax-multi-entity-consolidation-oracle",
    title: "UAE FTA 9% Corporate Tax: Chart of Accounts Redesign & Intercompany Matching in Oracle ERP",
    excerpt: "How multinational and family-office conglomerates in the UAE are restructuring Oracle General Ledger to meet Federal Tax Authority reporting, qualifying free zone exemptions, and transfer pricing rules.",
    category: "ERP",
    region: "UAE",
    readTime: "6 min read",
    publishDate: "October 2026",
    author: {
      name: "Harvey Specter",
      role: "Managing Director & Enterprise Architect",
      image: "/assets/team/harvey_specter.jpg",
    },
    tags: ["UAE Corporate Tax", "FTA Compliance", "Oracle GL", "Multi-Entity"],
    content: [
      "The introduction of the 9% UAE Corporate Tax requires enterprise finance leaders to revisit their statutory chart of accounts, intercompany balancing rules, and Free Zone Qualified Activities tracking.",
      "Discover the architectural blueprints for deploying Oracle Fusion Cloud Financials to automate tax group registrations, arm's length intercompany fee eliminations, and IFRS-aligned reconciliation."
    ],
  },
  {
    id: "insight-03",
    slug: "oracle-ai-demand-forecasting-gcc-supply-chain",
    title: "Applying Predictive AI & Machine Learning to GCC Supply Chains and Bonded Warehousing",
    excerpt: "Case study insights on deploying Oracle AI and Fusion SCM algorithms to mitigate shipping disruptions, seasonal Ramadan surges, and cross-border GCC customs lead times.",
    category: "AI",
    region: "GCC",
    readTime: "8 min read",
    publishDate: "October 2026",
    author: {
      name: "Omar Khalid",
      role: "Supply Chain & Logistics Practice Lead",
      image: "/assets/team/omar_khalid.jpg",
    },
    tags: ["Enterprise AI", "Oracle SCM", "Demand Forecasting", "GCC Logistics"],
    content: [
      "Volatile sea freight routes and high import reliance make inventory forecasting a multi-million-dollar challenge for GCC distributors.",
      "Explore how integrated Oracle Machine Learning models analyze historical sales velocities, lead times, and customs clearance delays to optimize safety stock parameters dynamically."
    ],
  },
  {
    id: "insight-04",
    slug: "uae-wps-saudi-gosi-oracle-hcm-cloud",
    title: "Automating UAE WPS and Saudi GOSI: End-to-End Compliance with Oracle HCM Cloud",
    excerpt: "A practical implementation walkthrough for achieving 100% automated Wages Protection System (WPS) SIF file generation, MOHRE labor quotas, and Saudi Nitaqat grading.",
    category: "HCM",
    region: "GCC",
    readTime: "5 min read",
    publishDate: "September 2026",
    author: {
      name: "Amelia Carter",
      role: "HCM & Payroll Practice Lead",
      image: "/assets/team/amelia_carter.jpg",
    },
    tags: ["Oracle HCM", "UAE WPS", "Saudi GOSI", "Payroll Localization"],
    content: [
      "Managing complex regional workforces across UAE, KSA, and Qatar requires strict compliance with statutory payroll schedules and electronic file formats.",
      "Learn how to configure Oracle Payroll Cloud rules to calculate end-of-service gratuities, GOSI social security deductions, and zero-defect WPS SIF bank distribution files."
    ],
  },
  {
    id: "insight-05",
    slug: "fidic-claims-wbs-cost-control-oracle-ppm",
    title: "Mastering FIDIC Subcontractor Claims & WBS Costing on Oracle PPM",
    excerpt: "How regional mega-contractors eliminate billing leakage, manage Interim Payment Certificates (IPC), and protect project gross margins across multi-billion-dollar developments.",
    category: "SCM",
    region: "UAE",
    readTime: "9 min read",
    publishDate: "August 2026",
    author: {
      name: "Harvey Specter",
      role: "Managing Director",
      image: "/assets/team/harvey_specter.jpg",
    },
    tags: ["Oracle PPM", "FIDIC Contracting", "WBS Costing", "Construction"],
    content: [
      "Large-scale construction contracts frequently suffer from multi-month delays in variation order approvals and disputed retention payments.",
      "We detail how Oracle Project Portfolio Management (PPM) bridges site quantity surveyors with enterprise finance for real-time earned value analysis (EVA)."
    ],
  },
  {
    id: "insight-06",
    slug: "oracle-integration-cloud-banking-host-to-host",
    title: "Host-to-Host Banking with FAB, Emirates NBD & Al Rajhi via Oracle OIC",
    excerpt: "Architectural blueprints for secure, ISO 20022-compliant direct payment rails, automated bank statement reconciliations, and real-time liquidity streaming.",
    category: "ERP",
    region: "GCC",
    readTime: "7 min read",
    publishDate: "August 2026",
    author: {
      name: "Emma Cooper",
      role: "Lead Solution Architect",
      image: "/assets/team/emma_cooper.jpg",
    },
    tags: ["OIC Middleware", "Banking APIs", "ISO 20022", "Host-to-Host"],
    content: [
      "Direct host-to-host connectivity between Oracle Cloud and tier-1 GCC banks eliminates manual payment batch generation and reduces corporate fraud risk.",
      "Review architectural patterns for MT940 and CAMT.053 automated bank statement parsing, cryptographic signing, and multi-entity cash positioning."
    ],
  },
];
