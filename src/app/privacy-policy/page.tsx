"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SubpageHero } from "@/components/SubpageHero";
import { BookCallModal } from "@/components/BookCallModal";

export default function PrivacyPolicyPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenBookCall={() => setModalOpen(true)} />

      <main className="flex-1">
        <SubpageHero
          badge="Enterprise Governance"
          title="Privacy Policy &amp;"
          titleHighlight="Data Sovereignty."
          description="How SIFRA TECH adheres to UAE Federal Decree-Law No. 45/2021 on Personal Data Protection, Saudi Personal Data Protection Law (PDPL), and Qatar Law No. 13 of 2016."
          breadcrumbs={[{ label: "Privacy Policy" }]}
        />

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">1. Regional Data Sovereignty Mandate</h2>
              <p>
                SIFRA TECH operates strictly within the sovereign jurisdictions of the United Arab Emirates, Kingdom of Saudi Arabia, and the State of Qatar. All enterprise consulting telemetry, client ERP staging databases, and migration testing pipelines remain strictly localized within GCC-domiciled Oracle Cloud Infrastructure (OCI) sovereign tenancies (e.g., OCI Dubai, OCI Abu Dhabi, OCI Riyadh, and OCI Doha).
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">2. Client Data Isolation &amp; Confidentiality</h2>
              <p>
                Under our standard Enterprise Services Agreement (ESA), client transactional records, financial ledgers, payroll SIF data, and patient/employee identifiable records are never persisted outside approved customer environments. Our migration extractors operate with encrypted, ephemeral memory mappings that are wiped immediately upon verification signature.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">3. Statutory Disclosure Compliance</h2>
              <p>
                We collect personal contact details solely to coordinate technical discovery sessions, advisory updates, and recruitment evaluations. We never sell, lease, or monetize client contacts. Data retention periods comply with UAE FTA and KSA ZATCA 5-year statutory audit requirements where applicable.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">4. Data Protection Officer (DPO) Contact</h2>
              <p>
                For data access requests, rectification, or sovereignty queries, contact our Data Governance Office at <strong className="text-slate-900">dpo@sifratech.com</strong> or write to SIFRA TECH FZ-LLC, Dubai Internet City, Building 3, Level 4, Dubai, UAE.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenBookCall={() => setModalOpen(true)} />

      <BookCallModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTopic="Data Privacy Inquiry"
      />
    </div>
  );
}
