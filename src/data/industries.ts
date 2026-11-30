export interface IndustryData {
  id: string;
  slug: string;
  num: string;
  name: string;
  subtitle: string;
  description: string;
  heroDescription: string;
  metric: string;
  metricLabel: string;
  bgImage: string;
  oracleModules: string[];
  challenges: { title: string; desc: string }[];
  regulatoryContext: string[];
  relatedCaseStudies: string[];
  metaTitle: string;
  metaDescription: string;
}

export const industries: IndustryData[] = [
  {
    id: "construction",
    slug: "construction-engineering",
    num: "01",
    name: "Construction & Engineering",
    subtitle: "Project delivery & cost control",
    description:
      "Unifying WBS budgeting, FIDIC subcontractor claims, retention accounting, and real-time earned value forecasting across GCC mega-projects.",
    heroDescription:
      "GCC construction and engineering firms manage some of the world's most complex capital projects — from NEOM and Expo City Dubai to Qatar's FIFA infrastructure. We implement Oracle PPM, Procurement, and Financials to give project directors live WBS margin visibility, automate FIDIC IPC claims, and eliminate billing leakage across multi-site operations.",
    metric: "18%",
    metricLabel: "Margin Saved",
    bgImage: "/assets/sectors/construction.jpg",
    oracleModules: ["Oracle PPM", "Procurement Cloud", "Financials", "OTBI Analytics"],
    challenges: [
      { title: "WBS Cost Overruns", desc: "Real-time cost-to-complete visibility across 40+ active sites eliminates month-end surprises." },
      { title: "FIDIC Claims Leakage", desc: "Automated IPC workflows and retention tracking close billing gaps worth millions per project." },
      { title: "Subcontractor Management", desc: "Variation order approvals, back-charge tracking, and progress certification in one system." },
      { title: "Multi-Entity Consolidation", desc: "JV accounting, intercompany eliminations, and project-level P&L across legal entities." },
    ],
    regulatoryContext: [
      "FIDIC Red/Yellow Book contracting terms",
      "UAE RERA construction compliance",
      "Saudi Aramco vendor qualification",
      "IFRS 15 / ASC 606 revenue recognition",
      "Percentage-of-completion (PoC) accounting",
    ],
    relatedCaseStudies: ["uae-construction"],
    metaTitle: "Oracle ERP for Construction & Engineering — GCC Projects | SIFRA TECH",
    metaDescription:
      "Oracle PPM and Financials for GCC construction — FIDIC claims, WBS budgeting, and project margin visibility across mega-projects.",
  },
  {
    id: "healthcare",
    slug: "healthcare-medical",
    num: "02",
    name: "Healthcare & Medical",
    subtitle: "Clinical & financial operations",
    description:
      "End-to-end hospital network ERP with batch/expiry inventory tracking, insurance claims reconciliation, and DHA/MOHRE compliance.",
    heroDescription:
      "Healthcare groups across the GCC operate under intense regulatory pressure — from ZATCA e-invoicing to DHA licensing and MOHRE workforce compliance. We implement Oracle Financials, Inventory/WMS, and HCM to connect clinical supply chains with group finance, automate insurance claims reconciliation, and deliver 99%+ stock accuracy.",
    metric: "99.4%",
    metricLabel: "Stock Accuracy",
    bgImage: "/assets/sectors/healthcare.jpg",
    oracleModules: ["Financials", "Inventory & WMS", "HCM Cloud", "ZATCA Phase 2"],
    challenges: [
      { title: "Clinical Inventory", desc: "Batch/lot tracking with expiry alerts, temperature monitoring integration, and controlled substance accounting." },
      { title: "Insurance Reconciliation", desc: "Automated payer reconciliation matching claims against remittance advices for faster cash collection." },
      { title: "ZATCA Compliance", desc: "Real-time e-invoice clearance for all patient billing, vendor payments, and intercompany transactions." },
      { title: "Workforce Compliance", desc: "DHA/DOH licensing verification, MOHRE labor law adherence, and WPS payroll for clinical staff." },
    ],
    regulatoryContext: [
      "ZATCA Phase 2 e-invoice clearance",
      "DHA/DOH facility licensing",
      "MOHRE workforce regulations",
      "Saudi SFDA pharmaceutical tracking",
      "HAAD/JCI accreditation compliance",
    ],
    relatedCaseStudies: ["ksa-healthcare"],
    metaTitle: "Oracle ERP for Healthcare — ZATCA, Clinical SCM & HCM | SIFRA TECH",
    metaDescription:
      "Oracle Financials and Inventory for GCC healthcare — ZATCA Phase 2, clinical supply chain, and insurance reconciliation.",
  },
  {
    id: "oil-gas",
    slug: "oil-gas",
    num: "03",
    name: "Oil & Gas",
    subtitle: "Upstream & supply chain",
    description:
      "Purpose-built Oracle ERP for joint venture accounting, complex MRO asset maintenance, and rugged field supply chain logistics.",
    heroDescription:
      "Oil & gas operators in the GCC manage complex joint ventures, massive asset portfolios, and remote field logistics. We implement Oracle EAM, Financials, and OIC to automate JV accounting, predictive maintenance scheduling, and field supply chain operations — reducing asset downtime and improving COPAS-compliant cost allocation.",
    metric: "42%",
    metricLabel: "Less Downtime",
    bgImage: "/assets/sectors/oil-gas.jpg",
    oracleModules: ["Enterprise Asset Management", "JV Accounting", "OIC Integration", "SCM"],
    challenges: [
      { title: "JV Accounting", desc: "COPAS-compliant cost allocation, AFE tracking, and automated partner billing across joint venture arrangements." },
      { title: "Asset Maintenance", desc: "Preventive and predictive maintenance scheduling with IoT sensor integration for critical equipment." },
      { title: "Field Logistics", desc: "Remote site inventory management, emergency spares procurement, and rugged mobile receiving." },
      { title: "Regulatory Reporting", desc: "Production sharing agreement (PSA) reporting, royalty calculations, and government audit compliance." },
    ],
    regulatoryContext: [
      "COPAS joint venture accounting standards",
      "ADNOC/Saudi Aramco vendor qualification",
      "HSE incident reporting requirements",
      "Production sharing agreement (PSA) compliance",
      "UAE/KSA environmental regulations",
    ],
    relatedCaseStudies: ["qatar-maritime"],
    metaTitle: "Oracle ERP for Oil & Gas — JV Accounting & Asset Management | SIFRA TECH",
    metaDescription:
      "Oracle EAM and Financials for GCC oil & gas — joint venture accounting, asset maintenance, and field logistics.",
  },
  {
    id: "hospitality",
    slug: "hospitality",
    num: "04",
    name: "Hospitality",
    subtitle: "Hotels, workforce & finance",
    description:
      "Multi-property ledger consolidation, automated 24/7 POS revenue feeds, and seasonal WPS/GOSI workforce payroll automation.",
    heroDescription:
      "Luxury hotel groups and F&B conglomerates across the GCC operate 24/7 with seasonal workforce fluctuations and complex multi-property accounting. We implement Oracle HCM, Financials, and EPM to automate WPS payroll across properties, consolidate group-wide financials, and integrate POS revenue feeds for real-time visibility.",
    metric: "60%",
    metricLabel: "Faster Close",
    bgImage: "/assets/sectors/hospitality.jpg",
    oracleModules: ["Financials", "HCM Cloud", "EPM Planning", "OIC Integration"],
    challenges: [
      { title: "Multi-Property Finance", desc: "Unified chart of accounts across hotel portfolio with automated intercompany room block settlements." },
      { title: "POS Revenue Sync", desc: "24/7 automated F&B, spa, and room revenue feeds from Opera/Micros into Oracle Cloud Financials." },
      { title: "Seasonal Workforce", desc: "Automated onboarding/offboarding, visa tracking, and WPS payroll for fluctuating headcounts." },
      { title: "Group Consolidation", desc: "Real-time multi-entity consolidation with currency translation and management reporting by property." },
    ],
    regulatoryContext: [
      "UAE WPS (Wages Protection System)",
      "DTCM tourism directives",
      "UAE FTA VAT on hospitality services",
      "MOHRE seasonal labor regulations",
      "Saudi SCTH hospitality standards",
    ],
    relatedCaseStudies: ["dubai-hospitality"],
    metaTitle: "Oracle ERP for Hospitality — Multi-Property Finance & HCM | SIFRA TECH",
    metaDescription:
      "Oracle HCM and Financials for GCC hospitality — multi-property consolidation, WPS payroll, and POS integration.",
  },
  {
    id: "marine",
    slug: "marine",
    num: "05",
    name: "Marine & Port Logistics",
    subtitle: "Fleet & maritime logistics",
    description:
      "Dry-docking CapEx tracking, bunker & spare-parts procurement, and multi-currency port agency billing on one Oracle Cloud backbone.",
    heroDescription:
      "Maritime operators and port authorities in the GCC manage complex vessel operations, drydocking schedules, and multi-currency billing across international ports. We implement Oracle Financials, OIC, and Asset Management to bridge live port dispatch with shore finance, automate vessel billing, and eliminate manual reconciliation lags.",
    metric: "30%",
    metricLabel: "Faster Turnaround",
    bgImage: "/assets/sectors/marine.jpg",
    oracleModules: ["Fleet Management", "Procurement Cloud", "VBCS Portals", "OIC Integration"],
    challenges: [
      { title: "Port Billing Automation", desc: "Real-time vessel-to-ledger billing feeds eliminating 48-hour manual reconciliation lags." },
      { title: "Drydocking CapEx", desc: "Capital expenditure tracking for drydocking programs with component-level asset depreciation." },
      { title: "Multi-Currency GL", desc: "Automated FX revaluation and translation across global port operations and agencies." },
      { title: "Spare Parts Procurement", desc: "Emergency spares sourcing with global vendor catalogs and automated customs documentation." },
    ],
    regulatoryContext: [
      "IMO maritime safety regulations",
      "UAE Federal Transport Authority directives",
      "Qatar Port Authority operating standards",
      "IACS classification society requirements",
      "Multi-jurisdictional customs & trade compliance",
    ],
    relatedCaseStudies: ["qatar-maritime"],
    metaTitle: "Oracle ERP for Marine & Port Logistics — GCC Maritime | SIFRA TECH",
    metaDescription:
      "Oracle integration for GCC maritime — port billing automation, drydocking CapEx, and multi-currency operations.",
  },
  {
    id: "manufacturing",
    slug: "manufacturing",
    num: "06",
    name: "Industrial Manufacturing",
    subtitle: "Production & quality control",
    description:
      "Shop-floor manufacturing execution, BOM variance costing, and quality management directly connected to Oracle Financials.",
    heroDescription:
      "GCC manufacturers are scaling production capacity to support Vision 2030 industrialization goals. We implement Oracle Manufacturing, Quality Management, and SCM to connect shop-floor execution with enterprise finance, delivering BOM variance visibility, production scheduling optimization, and quality traceability.",
    metric: "99.1%",
    metricLabel: "On-Time Delivery",
    bgImage: "/assets/sectors/manufacturing.jpg",
    oracleModules: ["Manufacturing Cloud", "Quality Management", "Planning", "Cost Management"],
    challenges: [
      { title: "Production Scheduling", desc: "Constraint-based scheduling with real-time shop-floor visibility and work order prioritization." },
      { title: "BOM Cost Control", desc: "Multi-level BOM variance analysis connecting material costs, labor, and overhead to financial reporting." },
      { title: "Quality Traceability", desc: "Lot/serial traceability from raw materials through finished goods with inspection result tracking." },
      { title: "Demand Planning", desc: "AI-assisted demand forecasting integrated with production planning and procurement triggers." },
    ],
    regulatoryContext: [
      "Saudi SASO product certification",
      "UAE ESMA quality standards",
      "GCC Standardization Organization (GSO) compliance",
      "ISO 9001/14001 certification requirements",
      "Saudi Vision 2030 industrial development mandates",
    ],
    relatedCaseStudies: [],
    metaTitle: "Oracle ERP for Manufacturing — Production & Quality | SIFRA TECH",
    metaDescription:
      "Oracle Manufacturing Cloud for GCC industry — BOM costing, quality management, and production scheduling.",
  },
];

export const industrySlugs = industries.map((i) => i.slug);
export const getIndustryBySlug = (slug: string) =>
  industries.find((i) => i.slug === slug);
