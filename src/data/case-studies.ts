export interface CaseStudyData {
  id: string;
  slug: string;
  num: string;
  shortLabel: string;
  location: string;
  timeline: string;
  title: string;
  subtitle: string;
  client: string;
  clientType: string;
  features: { title: string; desc: string }[];
  impactStat: string;
  impactLabel: string;
  photo: string;
  videoUrl: string;
  videoBadge: string;
  leadName: string;
  leadRole: string;
  leadImage: string;
  quote: string;
  tags: string[];
  challenge: string;
  solution: string;
  architecture: string[];
  outcomes: { metric: string; label: string; detail: string }[];
  timelinePhases: { phase: string; duration: string; activities: string[] }[];
  metaTitle: string;
  metaDescription: string;
}

export const caseStudies: CaseStudyData[] = [
  {
    id: "cs-01",
    slug: "uae-construction",
    num: "01",
    shortLabel: "UAE Construction",
    location: "Dubai, UAE",
    timeline: "16 Weeks",
    title: "Tier-1 Contracting EBS to Fusion Cloud Migration",
    subtitle:
      "Unified Oracle PPM, Procurement, and Financials across 40+ active mega-project sites — replacing disconnected spreadsheets with real-time margin visibility.",
    client: "Leading UAE Tier-1 Contracting Group",
    clientType: "Multi-billion dirham contracting conglomerate with 40+ active sites across UAE and KSA",
    features: [
      { title: "Live WBS Costing", desc: "Daily cost-to-complete visibility across every site." },
      { title: "FIDIC Claims", desc: "Automated subcontractor IPC & retention workflows." },
      { title: "Zero-Downtime Cutover", desc: "Clean migration from legacy EBS 12.1 to Cloud." },
      { title: "18% Margin Saved", desc: "Eliminated billing leakage and manual errors." },
    ],
    impactStat: "18%",
    impactLabel: "Project Margin Recovered",
    photo: "/assets/sectors/construction.jpg",
    videoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/2/23/Time-lapse_of_building_demolition_and_reconstruction_in_Zurich.webm",
    videoBadge: "High-Rise Construction Time-lapse",
    leadName: "Harvey Specter",
    leadRole: "Engagement Director",
    leadImage: "/assets/team/harvey_specter.jpg",
    quote:
      "Project directors now open one portal on Monday morning and see exact cost-to-complete across 40+ sites.",
    tags: ["Oracle PPM", "Procurement Cloud", "OTBI Analytics"],
    challenge:
      "The client operated Oracle EBS 12.1 across 40+ construction sites with critical project data trapped in disconnected Excel spreadsheets. Project directors had no real-time visibility into cost-to-complete, subcontractor claims were manually tracked in email chains, and billing leakage was estimated at 15-20% of project margins. Month-end close required 3 weeks of manual data consolidation.",
    solution:
      "We migrated the entire operation to Oracle Fusion Cloud with PPM, Procurement, and Financials in a phased 16-week rollout. Key innovations included real-time WBS cost feeds from site quantity surveyors, automated FIDIC IPC claim workflows with digital approval chains, and OTBI dashboards giving project directors daily margin visibility. The zero-downtime cutover strategy maintained continuous operations across all sites during the transition weekend.",
    architecture: [
      "Oracle Fusion Cloud PPM for WBS and project costing",
      "Oracle Procurement Cloud for subcontractor and vendor management",
      "Oracle Financials Cloud for multi-entity consolidation",
      "Oracle OIC for site system and legacy EBS data bridge",
      "OTBI Analytics for project margin dashboards",
    ],
    outcomes: [
      { metric: "18%", label: "Project Margin Recovered", detail: "Eliminated billing leakage and manual cost tracking errors across all sites." },
      { metric: "3x", label: "Faster Month-End Close", detail: "Reduced from 3 weeks manual consolidation to 5 business days automated close." },
      { metric: "40+", label: "Sites Live Day One", detail: "Zero-downtime cutover migrated all active sites in a single weekend." },
      { metric: "100%", label: "FIDIC Claim Automation", detail: "All IPC and retention workflows digitized with audit-ready approval trails." },
    ],
    timelinePhases: [
      { phase: "Discovery & Design", duration: "Weeks 1-4", activities: ["Current state assessment", "WBS structure design", "Data migration strategy", "FIDIC workflow mapping"] },
      { phase: "Build & Configure", duration: "Weeks 5-10", activities: ["PPM & Financials setup", "OIC integration development", "OTBI dashboard creation", "User acceptance testing"] },
      { phase: "Parallel Run & Cutover", duration: "Weeks 11-14", activities: ["Parallel-run validation", "Data migration execution", "Site-by-site go-live preparation", "Cutover rehearsals"] },
      { phase: "Go-Live & Stabilize", duration: "Weeks 15-16", activities: ["Zero-downtime cutover", "Hypercare support", "Performance tuning", "Knowledge transfer"] },
    ],
    metaTitle: "UAE Construction EBS to Fusion Cloud Migration | SIFRA TECH Case Study",
    metaDescription:
      "How a Tier-1 UAE contractor recovered 18% project margin by migrating from EBS to Oracle Fusion Cloud PPM across 40+ sites.",
  },
  {
    id: "cs-02",
    slug: "ksa-healthcare",
    num: "02",
    shortLabel: "KSA Healthcare",
    location: "Riyadh, KSA",
    timeline: "12 Weeks",
    title: "Multi-Hospital ZATCA Phase 2 & Clinical Supply Chain",
    subtitle:
      "Connected 11 hospital pharmacies and central finance on Oracle Fusion Inventory and Financials with automated ZATCA Phase 2 XML clearance.",
    client: "Major KSA Hospital Group",
    clientType: "11-hospital private healthcare network across Riyadh and Jeddah",
    features: [
      { title: "ZATCA Fatoora XML", desc: "Instant real-time e-invoice clearance & QR." },
      { title: "99.4% Stock Accuracy", desc: "Automated barcode batch & expiry tracking." },
      { title: "Faster Claims", desc: "3.5x faster insurance & payer reconciliation." },
      { title: "Clinical Focus", desc: "Pharmacists freed from manual stock audits." },
    ],
    impactStat: "99.4%",
    impactLabel: "Inventory Accuracy",
    photo: "/assets/sectors/healthcare.jpg",
    videoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/b/b5/Nueva_Central_de_la_Asistencia_P%C3%BAblica.webm",
    videoBadge: "Clinical Operations & Facility Overview",
    leadName: "Sarah Williams",
    leadRole: "Finance & ZATCA Lead",
    leadImage: "/assets/team/sarah_williams.jpg",
    quote:
      "Teams spend their time with patients instead of chasing stock counts, and every tax invoice clears instantly.",
    tags: ["Oracle Financials", "Inventory & WMS", "ZATCA Phase 2"],
    challenge:
      "The hospital group was facing ZATCA Phase 2 e-invoicing compliance deadlines while simultaneously struggling with manual pharmaceutical inventory management across 11 hospital pharmacies. Stock accuracy was below 85%, insurance claims reconciliation took 45+ days, and expired medications were being discovered during manual audits rather than proactively managed.",
    solution:
      "We implemented Oracle Fusion Financials with ZATCA Phase 2 XML integration and Oracle Inventory/WMS with barcode batch tracking in a 12-week accelerated deployment. The solution included automated e-invoice generation and GAZT clearance, real-time expiry alerts across all pharmacies, and an insurance claims reconciliation engine that matched payments to invoices automatically.",
    architecture: [
      "Oracle Fusion Cloud Financials for ZATCA-compliant billing",
      "Oracle Inventory & WMS for clinical supply chain",
      "Oracle OIC for ZATCA Fatoora portal integration",
      "BI Publisher for bilingual Arabic/English invoices",
      "Custom barcode scanning integration via VBCS",
    ],
    outcomes: [
      { metric: "99.4%", label: "Inventory Accuracy", detail: "From 85% manual accuracy to 99.4% with automated barcode batch tracking." },
      { metric: "3.5x", label: "Faster Claims Processing", detail: "Insurance reconciliation reduced from 45 days to under 13 days." },
      { metric: "100%", label: "ZATCA Compliance", detail: "All invoices cleared in real-time through Fatoora portal with QR codes." },
      { metric: "0", label: "Expired Stock Incidents", detail: "Proactive expiry alerts eliminated all post-discovery medication waste." },
    ],
    timelinePhases: [
      { phase: "Discovery & ZATCA Mapping", duration: "Weeks 1-3", activities: ["ZATCA Phase 2 requirements analysis", "Pharmacy workflow mapping", "Insurance payer integration scoping", "Data cleansing strategy"] },
      { phase: "Build & Integration", duration: "Weeks 4-8", activities: ["Financials & ZATCA configuration", "Inventory/WMS setup", "Barcode scanning integration", "Insurance reconciliation engine"] },
      { phase: "Testing & Validation", duration: "Weeks 9-10", activities: ["ZATCA sandbox testing", "Pharmacy pilot (3 hospitals)", "Claims reconciliation UAT", "Bilingual report validation"] },
      { phase: "Rollout & Stabilization", duration: "Weeks 11-12", activities: ["Full 11-hospital go-live", "Hypercare support", "Training completion", "Performance optimization"] },
    ],
    metaTitle: "KSA Healthcare ZATCA Phase 2 & Clinical Supply Chain | SIFRA TECH Case Study",
    metaDescription:
      "How a Saudi hospital group achieved 99.4% inventory accuracy and ZATCA compliance with Oracle Fusion Cloud.",
  },
  {
    id: "cs-03",
    slug: "qatar-maritime",
    num: "03",
    shortLabel: "Qatar Maritime",
    location: "Doha, Qatar",
    timeline: "18 Weeks",
    title: "Sovereign Maritime & Energy Hybrid OIC Integration",
    subtitle:
      "Bridged live port dispatch telemetry with shore Oracle Cloud Financials via Oracle Integration Cloud (OIC), eliminating 48-hour manual billing lags.",
    client: "Qatar Sovereign Maritime & Energy Enterprise",
    clientType: "State-owned maritime and energy conglomerate with port operations across the Arabian Gulf",
    features: [
      { title: "Real-Time OIC Sync", desc: "Automated vessel-to-ledger port billing feeds." },
      { title: "30% Turnaround", desc: "Faster berth & dry-docking operational cycles." },
      { title: "Multi-Currency GL", desc: "Automated FX revaluation across global ports." },
      { title: "Bank Host-to-Host", desc: "Direct encrypted payment rails via OCI." },
    ],
    impactStat: "30%",
    impactLabel: "Faster Vessel Turnaround",
    photo: "/assets/sectors/marine.jpg",
    videoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/7/73/Container_ship.webm",
    videoBadge: "Maritime Logistics & Port Operations",
    leadName: "Omar Khalid",
    leadRole: "SCM & Logistics Lead",
    leadImage: "/assets/team/omar_khalid.jpg",
    quote:
      "Connecting shore finance and live port operations eliminated thousands of hours of manual reconciliation.",
    tags: ["Oracle OIC", "Asset Management", "Multi-Currency GL"],
    challenge:
      "The sovereign maritime enterprise operated disconnected shore finance and port dispatch systems, creating 48-hour billing lags between vessel operations and financial recording. Multi-currency transactions across 5 currencies required manual FX journal entries, and bank payments were processed through spreadsheet-based wire transfer requests.",
    solution:
      "We implemented Oracle Integration Cloud (OIC) as the central integration hub connecting port dispatch telemetry with Oracle Financials Cloud. The solution included real-time vessel billing feeds, automated FX revaluation, host-to-host bank payment rails via QNB and Commercial Bank of Qatar, and drydocking CapEx tracking with component-level asset depreciation.",
    architecture: [
      "Oracle Integration Cloud (OIC) for real-time port-to-finance integration",
      "Oracle Financials Cloud for multi-currency GL and billing",
      "Oracle Enterprise Asset Management for drydocking and fleet",
      "Host-to-Host banking via OCI with QNB and CBQ",
      "Custom VBCS portal for port operations management",
    ],
    outcomes: [
      { metric: "30%", label: "Faster Vessel Turnaround", detail: "Reduced berth and drydocking cycle times through automated scheduling and billing." },
      { metric: "0", label: "Manual FX Entries", detail: "Fully automated multi-currency revaluation across 5 currencies." },
      { metric: "48h→0", label: "Billing Lag Eliminated", detail: "Real-time vessel-to-ledger billing replacing 48-hour manual reconciliation." },
      { metric: "100%", label: "Automated Payments", detail: "Host-to-host banking rails eliminated all manual wire transfer requests." },
    ],
    timelinePhases: [
      { phase: "Discovery & Integration Mapping", duration: "Weeks 1-4", activities: ["Port dispatch system analysis", "OIC integration architecture design", "Banking protocol assessment", "FX and multi-currency requirements"] },
      { phase: "OIC Development & Financials", duration: "Weeks 5-11", activities: ["Integration flow development", "Host-to-host banking configuration", "Asset management setup", "Multi-currency GL architecture"] },
      { phase: "Testing & Parallel Run", duration: "Weeks 12-15", activities: ["Integration testing with live port data", "Banking payment validation", "FX revaluation testing", "User acceptance testing"] },
      { phase: "Go-Live & Optimization", duration: "Weeks 16-18", activities: ["Production cutover", "Monitoring and alerting setup", "Performance optimization", "Operations team training"] },
    ],
    metaTitle: "Qatar Maritime OIC Integration & Multi-Currency GL | SIFRA TECH Case Study",
    metaDescription:
      "How a Qatar sovereign maritime enterprise eliminated 48-hour billing lags with Oracle OIC and automated multi-currency finance.",
  },
  {
    id: "cs-04",
    slug: "dubai-hospitality",
    num: "04",
    shortLabel: "Dubai Hospitality",
    location: "Dubai, UAE",
    timeline: "14 Weeks",
    title: "Luxury Hotel Portfolio Multi-Property ERP Consolidation",
    subtitle:
      "Consolidated 9 five-star properties onto one unified Oracle HCM, UAE WPS Payroll, and Cloud Financials platform with automated 24/7 POS revenue sync.",
    client: "Premier Dubai Luxury Hotel Group",
    clientType: "Portfolio of 9 five-star resort properties across Dubai and Abu Dhabi with 4,500+ employees",
    features: [
      { title: "Automated UAE WPS", desc: "Run multi-property payroll in hours, not a week." },
      { title: "24/7 POS Sync", desc: "Automated nightly F&B and room revenue feeds." },
      { title: "60% Faster Close", desc: "Unified group-wide monthly consolidation." },
      { title: "ESS Mobile Portal", desc: "Self-service leave & roster approvals for staff." },
    ],
    impactStat: "60%",
    impactLabel: "Faster Group Close",
    photo: "/assets/sectors/hospitality.jpg",
    videoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/0/08/Dubai%2C_UAE.webm",
    videoBadge: "Dubai Destination & Portfolio Skyline",
    leadName: "Amelia Carter",
    leadRole: "HCM & Payroll Lead",
    leadImage: "/assets/team/amelia_carter.jpg",
    quote:
      "HR teams across all 9 properties now run compliant UAE WPS payroll in hours instead of an entire week.",
    tags: ["Oracle HCM Cloud", "UAE WPS Payroll", "EPM Planning"],
    challenge:
      "The luxury hotel group operated 9 five-star properties on separate ERP instances, creating a fragmented financial view and payroll nightmare. WPS payroll processing took an entire week of manual compilation, POS revenue from restaurants and spas was reconciled manually against bank deposits, and month-end consolidation required 15+ working days.",
    solution:
      "We consolidated all 9 properties onto a unified Oracle HCM and Financials Cloud platform. The implementation included automated WPS SIF file generation across all properties, OIC-powered nightly POS revenue feeds from Opera PMS, and EPM-based group consolidation with property-level management reporting. Mobile ESS portals empowered 4,500+ staff with self-service capabilities.",
    architecture: [
      "Oracle HCM Cloud for multi-property workforce management",
      "Oracle Financials Cloud for group consolidation",
      "Oracle EPM for planning and budgeting",
      "Oracle OIC for Opera PMS/POS integration",
      "Mobile ESS/MSS via VBCS responsive portal",
    ],
    outcomes: [
      { metric: "60%", label: "Faster Group Close", detail: "Month-end consolidation reduced from 15 working days to 6 days." },
      { metric: "5h", label: "WPS Payroll Processing", detail: "From 1 week manual compilation to 5 hours automated processing across 9 properties." },
      { metric: "4,500+", label: "Staff on Mobile ESS", detail: "Self-service leave, roster, and payslip access via mobile app." },
      { metric: "100%", label: "POS Revenue Automated", detail: "Nightly automated revenue feeds from all F&B, spa, and room operations." },
    ],
    timelinePhases: [
      { phase: "Discovery & Unification Design", duration: "Weeks 1-3", activities: ["Multi-property chart of accounts design", "WPS payroll requirements across properties", "POS integration mapping", "Change management planning"] },
      { phase: "Build & Configure", duration: "Weeks 4-9", activities: ["HCM & Payroll configuration", "Financials multi-entity setup", "OIC POS integration development", "Mobile ESS portal build"] },
      { phase: "Phased Rollout", duration: "Weeks 10-12", activities: ["Pilot (3 properties)", "WPS parallel-run validation", "POS reconciliation testing", "Staff training sessions"] },
      { phase: "Full Go-Live", duration: "Weeks 13-14", activities: ["Remaining 6 properties go-live", "Hypercare support", "Consolidation cycle validation", "Executive reporting handover"] },
    ],
    metaTitle: "Dubai Hospitality Multi-Property ERP Consolidation | SIFRA TECH Case Study",
    metaDescription:
      "How a Dubai luxury hotel group achieved 60% faster close by consolidating 9 properties on Oracle HCM and Financials Cloud.",
  },
];

export const caseStudySlugs = caseStudies.map((cs) => cs.slug);
export const getCaseStudyBySlug = (slug: string) =>
  caseStudies.find((cs) => cs.slug === slug);
