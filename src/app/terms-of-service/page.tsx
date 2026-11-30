"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SubpageHero } from "@/components/SubpageHero";
import { BookCallModal } from "@/components/BookCallModal";

export default function TermsOfServicePage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenBookCall={() => setModalOpen(true)} />

      <main className="flex-1">
        <SubpageHero
          badge="Commercial Governance"
          title="Terms of Service &amp;"
          titleHighlight="Engagement Framework."
          description="Governing advisory, implementation, and SLA-backed support engagements across the United Arab Emirates, Kingdom of Saudi Arabia, and the State of Qatar."
          breadcrumbs={[{ label: "Terms of Service" }]}
        />

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">1. Scope of Enterprise Advisory</h2>
              <p>
                These Terms of Service govern preliminary technical discovery sessions, architecture evaluations, and Statements of Work (SOW) executed between SIFRA TECH and enterprise clients. Detailed project milestones, acceptance criteria, and penalty clauses are formalized in client-specific Master Services Agreements (MSA).
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">2. Intellectual Property &amp; Cloud Extensions</h2>
              <p>
                Custom VBCS Redwood extensions, OIC integration recipes, and BI Publisher templates developed specifically for a client become client property upon final milestone settlement. Proprietary SIFRA TECH migration accelerators and schema assessment scripts remain the intellectual property of SIFRA TECH.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">3. Governing Law &amp; Dispute Resolution</h2>
              <p>
                Commercial agreements executed in Dubai are governed by the laws of the United Arab Emirates and the Dubai International Financial Centre (DIFC) Courts. Contracts executed in Saudi Arabia are governed by the laws of the Kingdom of Saudi Arabia and SCCA arbitration rules. Contracts in Qatar are subject to QFC Court jurisdiction.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenBookCall={() => setModalOpen(true)} />

      <BookCallModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTopic="Commercial Terms Inquiry"
      />
    </div>
  );
}
