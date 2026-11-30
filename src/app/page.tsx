"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ModuleTicker } from "@/components/ModuleTicker";
import { AboutSection } from "@/components/AboutSection";
import { PartnerStrip } from "@/components/PartnerStrip";
import {
  OracleProductsSection,
  OracleProductItem,
} from "@/components/OracleProductsSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { AISection } from "@/components/AISection";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { BookCallModal } from "@/components/BookCallModal";
import { ModuleDetailModal } from "@/components/ModuleDetailModal";

export default function Home() {
  const [bookCallOpen, setBookCallOpen] = useState(false);
  const [bookCallTopic, setBookCallTopic] = useState("Oracle Fusion Cloud & AI Discovery");
  const [selectedProduct, setSelectedProduct] = useState<OracleProductItem | null>(null);

  const handleOpenBookCall = (topic?: string) => {
    if (topic) {
      setBookCallTopic(topic);
    }
    setBookCallOpen(true);
  };

  const handleSelectProduct = (product: OracleProductItem) => {
    setSelectedProduct(product);
  };

  const handleRequestWalkthrough = (moduleName: string) => {
    setBookCallTopic(`Module Walkthrough: ${moduleName}`);
    setBookCallOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-white text-slate-900 overflow-x-hidden">
      {/* 1. Sticky Top Navigation Bar */}
      <Navbar onOpenBookCall={() => handleOpenBookCall("Strategic Discovery Session")} />

      {/* Main Page Flow strictly cloning sifrareference.jpeg */}
      <main>
        {/* 2. Hero Section (Dark Navy Mesh Backdrop) */}
        <HeroSection onOpenBookCall={() => handleOpenBookCall("Executive Discovery Session")} />

        {/* 3. Horizontal Module Ticker Ribbon */}
        <ModuleTicker />

        {/* 4. About Us & Leadership Grid ("The Team Behind the Transformation") */}
        <AboutSection />

        {/* 5. Partner / Ecosystem Banner Strip */}
        <PartnerStrip />

        {/* 6. Oracle Products & Module Expertise (Interactive Tabbed Matrix) */}
        <OracleProductsSection
          onSelectProduct={handleSelectProduct}
          onRequestWalkthrough={handleRequestWalkthrough}
        />

        {/* 7. Industries We Elevate (Interactive Sector Cards) */}
        <IndustriesSection onOpenBookCall={handleOpenBookCall} />

        {/* 8. Case Studies Showcase ("Real Transformations. Measurable Outcomes.") */}
        <CaseStudiesSection onOpenBookCall={handleOpenBookCall} />

        {/* 9. AI Section ("AI Across the Entire Oracle Engagement") */}
        <AISection onOpenBookCall={() => handleOpenBookCall("Enterprise AI Strategy")} />

        {/* 10. Bottom CTA Banner ("Ready to architect your enterprise future ?") */}
        <CtaBanner onOpenBookCall={() => handleOpenBookCall("Future Architecture Discovery")} />
      </main>

      {/* 11. Footer */}
      <Footer onOpenBookCall={() => handleOpenBookCall("Consultation Request")} />

      {/* Modals & Interactive Overlays */}
      <BookCallModal
        isOpen={bookCallOpen}
        onClose={() => setBookCallOpen(false)}
        initialTopic={bookCallTopic}
      />

      <ModuleDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestWalkthrough={handleRequestWalkthrough}
      />
    </div>
  );
}
