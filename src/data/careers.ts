export interface CareerRole {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: "Dubai Internet City, UAE" | "Riyadh, KSA" | "Doha, Qatar" | "Hybrid / GCC";
  type: "Full-time" | "Contract / Project-based";
  experience: string;
  summary: string;
  keyResponsibilities: string[];
  qualifications: string[];
  benefits: string[];
}

export const careerRoles: CareerRole[] = [
  {
    id: "role-01",
    slug: "senior-oracle-fusion-financials-consultant",
    title: "Senior Oracle Fusion Financials Consultant",
    department: "Enterprise ERP Practice",
    location: "Dubai Internet City, UAE",
    type: "Full-time",
    experience: "7+ Years",
    summary: "Lead end-to-end Oracle Fusion Cloud Financials implementations for flagship enterprise clients across the UAE and KSA, with primary focus on General Ledger, ZATCA Phase 2 e-invoicing, and UAE FTA Corporate Tax compliance.",
    keyResponsibilities: [
      "Architect multi-entity chart of accounts, intercompany balancing rules, and fast-close ledgers in Oracle Fusion Cloud.",
      "Lead client workshops, business process mapping, and functional design documents for GL, AP, AR, FA, and Cash Management.",
      "Configure and test ZATCA Phase 2 Fatoora XML clearance and UAE Corporate Tax rules engines.",
      "Oversee integration testing with OIC middleware and banking host-to-host interfaces.",
    ],
    qualifications: [
      "7+ years of hands-on Oracle ERP experience (minimum 3 full-lifecycle Oracle Fusion Cloud implementations).",
      "Oracle Cloud Financials Certified Implementation Specialist certification.",
      "Deep functional understanding of GCC tax regimes (UAE Corporate Tax & VAT, KSA ZATCA e-invoicing).",
      "Strong bilingual communication (Arabic and English) preferred.",
    ],
    benefits: [
      "Competitive tax-free GCC executive package with performance bonus.",
      "Comprehensive family private medical insurance and UAE residency visa sponsorship.",
      "Annual flight allowance and continuous Oracle professional certification sponsorships.",
    ],
  },
  {
    id: "role-02",
    slug: "oracle-hcm-payroll-architect-riyadh",
    title: "Oracle HCM & Payroll Solution Architect",
    department: "Human Capital Management Practice",
    location: "Riyadh, KSA",
    type: "Full-time",
    experience: "8+ Years",
    summary: "Drive regional HCM and localized payroll digital transformations for government entities and private hospital networks in Saudi Arabia, mastering Saudi GOSI, WPS compliance, and Muqeem integration.",
    keyResponsibilities: [
      "Lead architecture and deployment of Oracle Fusion HCM Cloud covering Core HR, Payroll, Talent, and Time & Labor.",
      "Implement localized Saudi GOSI contribution rules, Nitaqat Saudization quotas, and electronic WPS bank processing.",
      "Advise C-level HR directors on digital operating models and self-service employee mobile experiences.",
      "Mentor and guide junior functional consultants and integration teams.",
    ],
    qualifications: [
      "8+ years implementing Oracle HCM / HRMS solutions with proven GCC / Saudi delivery track record.",
      "Deep expertise in Saudi Labor Law, GOSI, WPS, and Muqeem government platform integrations.",
      "Oracle Cloud HCM Certified Solution Architect credential.",
      "Fluency in Arabic and English is required.",
    ],
    benefits: [
      "Top-tier compensation package aligned with Riyadh enterprise consulting market.",
      "Full family medical, housing allowance, and schooling assistance.",
      "Leadership progression path within our high-growth KSA operations.",
    ],
  },
  {
    id: "role-03",
    slug: "oic-integration-architect-middleware",
    title: "Oracle Integration Cloud (OIC) Lead Architect",
    department: "Cloud Architecture & Integration",
    location: "Doha, Qatar",
    type: "Full-time",
    experience: "6+ Years",
    summary: "Design and implement high-resilience enterprise integrations connecting Oracle Cloud ERP with GCC banking networks, maritime logistics platforms, and legacy core systems.",
    keyResponsibilities: [
      "Design and deploy enterprise API architectures using Oracle Integration Cloud (OIC), REST/SOAP APIs, and OCI Event streams.",
      "Implement secure host-to-host banking integrations (ISO 20022 MT940/CAMT.053) with leading GCC financial institutions.",
      "Ensure sub-second response times, automated error escalation, and audit logging for mission-critical interfaces.",
      "Collaborate with functional teams to support zero-downtime cutovers during complex cloud migrations.",
    ],
    qualifications: [
      "6+ years enterprise integration engineering, including 3+ years dedicated to Oracle Integration Cloud (OIC).",
      "Demonstrated experience with banking protocols, encrypted payload handling, and high-throughput webhooks.",
      "Oracle Cloud Platform Enterprise Analytics / Integration Certified Specialist.",
      "Strong proficiency in JSON, XML/XSLT transformations, and cloud security frameworks.",
    ],
    benefits: [
      "Tax-free Qatar executive package, including accommodation and relocation support.",
      "Premium health coverage and annual business-class travel allowances.",
      "Access to cutting-edge Oracle OCI and generative AI integration platforms.",
    ],
  },
  {
    id: "role-04",
    slug: "oracle-ppm-construction-consultant",
    title: "Oracle PPM Consultant — Construction & FIDIC",
    department: "Engineering & SCM Practice",
    location: "Dubai Internet City, UAE",
    type: "Full-time",
    experience: "5+ Years",
    summary: "Deliver Oracle Project Portfolio Management (PPM) solutions for major GCC infrastructure contractors, specializing in multi-tier WBS budgeting, FIDIC claims, and earned value analysis.",
    keyResponsibilities: [
      "Configure Oracle PPM Cloud modules: Project Costing, Project Billing, and Project Contracts.",
      "Map FIDIC Interim Payment Certificates (IPC), retention releases, and variation orders into automated Oracle workflows.",
      "Build real-time executive margin and CPI/SPI dashboards using OTBI and BI Publisher.",
      "Train project controllers, commercial managers, and site quantity surveyors.",
    ],
    qualifications: [
      "5+ years implementing Oracle PPM (Fusion Cloud or EBS R12) in construction/EPC environments.",
      "Strong understanding of FIDIC contract standards and percentage-of-completion (PoC) accounting.",
      "Bachelor's degree in Civil Engineering, Construction Management, or Finance.",
    ],
    benefits: [
      "Competitive UAE salary with project milestone completion bonuses.",
      "Comprehensive medical insurance and visa coverage.",
      "Exposure to regional landmark engineering mega-projects.",
    ],
  },
];
