"use client";

import React, { useState } from "react";
import { CheckCircle2, ShieldCheck, FileCheck, Award, Building2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SubpageHero } from "@/components/SubpageHero";
import { BookCallModal } from "@/components/BookCallModal";

export default function GCCCompliancePage() {
  const [modalOpen, setModalOpen] = useState(false);

  const compliancePillars = [
    {
      title: "KSA ZATCA Phase 2 (Fatoora)",
      authority: "Zakat, Tax and Customs Authority — Kingdom of Saudi Arabia",
      desc: "Complete technical compliance with ZATCA Phase 2 integration mandate. Automated generation of UBL 2.1 XML invoices, Cryptographic Stamp Identifiers (CSID), QR codes, and sub-second API clearance with GAZT Fatoora portal.",
      deliverables: ["CSID onboarding automation", "Tamper-proof cryptographic stamping", "Real-time clearance & rejection callback handling"],
    },
    {
      title: "UAE Federal Tax Authority (FTA) Corporate Tax & VAT",
      authority: "Federal Tax Authority — United Arab Emirates",
      desc: "Full alignment with Federal Decree-Law No. 47/2022 on the Taxation of Corporations and Businesses (9% regime) and Cabinet Decision on Qualifying Free Zone Persons. Automated transfer pricing logs and tax grouping.",
      deliverables: ["Statutory CoA tax alignment", "Qualifying activity segregation", "Automated VAT return bursting in Arabic/English"],
    },
    {
      title: "Wages Protection System (WPS) & Saudi GOSI",
      authority: "UAE MOHRE, Central Bank of UAE, Saudi GOSI & Ministry of Human Resources",
      desc: "Automated Wages Protection System (WPS) SIF file generation, GOSI social security deduction engines, and Saudi Nitaqat grading calculations directly within Oracle Fusion HCM Cloud Payroll.",
      deliverables: ["Zero-defect SIF bank file export", "GOSI monthly contribution reconciliation", "Automated end-of-service gratuity calculations"],
    },
    {
      title: "FIDIC Contracting & PoC Accounting",
      authority: "International Federation of Consulting Engineers (FIDIC) & IFRS 15",
      desc: "Contract administration tailored for Middle East construction under FIDIC Red and Yellow Book provisions. Automated Interim Payment Certificate (IPC) claims, retention accounting, and Percentage of Completion (PoC) revenue recognition.",
      deliverables: ["Multi-tier WBS cost structures", "Subcontractor back-charge tracking", "Earned Value Analysis (EVA) governance"],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenBookCall={() => setModalOpen(true)} />

      <main className="flex-1">
        <SubpageHero
          badge="Statutory Regulatory Engineering"
          title="GCC Statutory Compliance &"
          titleHighlight="Audit-Ready Frameworks."
          description="How SIFRA TECH certifies Oracle Fusion Cloud and E-Business Suite deployments against strict statutory mandates in the UAE, Kingdom of Saudi Arabia, and Qatar."
          breadcrumbs={[{ label: "GCC Compliance" }]}
          ctaText="Request Compliance Audit"
          onCtaClick={() => setModalOpen(true)}
          secondaryCtaText="Explore Practices"
          secondaryCtaHref="/what-we-offer"
        />

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold text-[#1e4cd6] uppercase tracking-wider">
                Regulatory Standards Matrix
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                Mandates We Engineer Into Every Go-Live
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {compliancePillars.map((p, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#1e4cd6] text-[11px] font-bold">
                      <ShieldCheck className="w-4 h-4" />
                      <span>{p.authority}</span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900">{p.title}</h3>

                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {p.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-2">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                      Certified Deliverables
                    </span>
                    {p.deliverables.map((del, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenBookCall={() => setModalOpen(true)} />

      <BookCallModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTopic="Compliance Readiness Audit"
      />
    </div>
  );
}
