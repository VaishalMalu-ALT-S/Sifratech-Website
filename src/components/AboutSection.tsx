"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  exp: string;
  location: string;
  specialization: string;
  bio: string;
}

export function AboutSection() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const team: TeamMember[] = [
    {
      id: "harvey",
      name: "Harvey Specter",
      role: "Managing Director",
      image: "/assets/team/harvey_specter.jpg",
      exp: "18+ Years",
      location: "Dubai, UAE",
      specialization: "Enterprise Advisory, Executive Governance & GCC Expansion",
      bio: "Leads Sifra Tech's strategic advisory practice across UAE, Saudi Arabia, and Qatar. Over 18 years steering complex multi-country ERP transformations for sovereign entities, top-tier conglomerates, and defense leaders.",
    },
    {
      id: "sarah",
      name: "Sarah Williams",
      role: "Director",
      image: "/assets/team/sarah_williams.jpg",
      exp: "14+ Years",
      location: "Riyadh, KSA",
      specialization: "Oracle Fusion Finance, EPM & Compliance",
      bio: "Specializes in large-scale Financials and EPM transformations. Expert in ZATCA Phase 2 e-invoicing compliance, IFRS 16/17 implementations, and multi-currency consolidation architectures across GCC.",
    },
    {
      id: "emma",
      name: "Emma Cooper",
      role: "Solution Architect",
      image: "/assets/team/emma_cooper.jpg",
      exp: "12+ Years",
      location: "Doha, Qatar",
      specialization: "Enterprise Architecture, OIC & Redwood UX",
      bio: "Architects zero-downtime migration pipelines from legacy EBS to Oracle Fusion Cloud. Master of Oracle Integration Cloud (OIC), API design, and bespoke Redwood/VBCS extension engineering.",
    },
    {
      id: "omar",
      name: "Omar Khalid",
      role: "SCM Lead",
      image: "/assets/team/omar_khalid.jpg",
      exp: "11+ Years",
      location: "Abu Dhabi, UAE",
      specialization: "Supply Chain Management, WMS & Manufacturing",
      bio: "Hands-on operations leader who has optimized warehouse logistics, discrete manufacturing, and demand forecasting for leading industrial, oil & gas, and medical distributors across the Middle East.",
    },
    {
      id: "amelia",
      name: "Amelia Carter",
      role: "Oracle Consultant",
      image: "/assets/team/amelia_carter.jpg",
      exp: "8+ Years",
      location: "Dubai, UAE",
      specialization: "HCM, Localized Payroll & Workforce Health",
      bio: "Drives HCM Cloud adoption, self-service portals, and localized GCC payroll frameworks adhering to UAE WPS, Saudi GOSI, and Qatar labor regulations.",
    },
  ];

  return (
    <section id="about-us" className="py-24 lg:py-28 bg-white relative overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Split: Eyebrow + Heading (Left) vs Intro Description (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">
          <div className="lg:col-span-5 space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#081b47]">
              <span className="w-2 h-2 rounded-xs bg-[#081b47]" />
              <span>Practice Leadership // Sovereign Advisory</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#081b47] tracking-tight leading-[1.15]">
              The Team <br className="hidden sm:block" />
              Behind the Transformation.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-3.5 text-slate-600 text-sm leading-relaxed font-sans-clean">
            <p className="font-semibold text-slate-900 text-base">
              Sifra Tech is a dedicated Oracle Fusion Cloud and E-Business Suite advisory firm headquartered in Dubai Internet City with sovereign teams in Riyadh and Doha.
            </p>
            <p>
              We operate exclusively in the Oracle enterprise ecosystem. Our practice leaders have guided multi-entity ledger consolidations, complex manufacturing supply chains, and sovereign tax compliance across UAE, Saudi Arabia, and Qatar. Every client engagement is steered directly by senior principals from initial architectural discovery to cutover.
            </p>
          </div>
        </div>

        {/* 5-Column Team Grid with modern card elevation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6">
          {team.map((member) => (
            <div
              key={member.id}
              onClick={() => setSelectedMember(member)}
              className="group cursor-pointer flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1"
            >
              {/* High-Resolution Portrait Container */}
              <div className="relative w-full aspect-[4/5] rounded-sm overflow-hidden bg-slate-100 shadow-2xs border border-slate-300 group-hover:border-[#081b47] transition-all duration-300">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 160px, (max-width: 1024px) 200px, 240px"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-2 left-2 right-2 text-[10px] font-mono uppercase tracking-wider text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  {member.location}
                </div>
              </div>

              {/* Name & Role */}
              <div className="mt-3.5 space-y-0.5">
                <h3 className="font-editorial text-base font-medium text-slate-900 tracking-tight group-hover:text-[#081b47] transition-colors">
                  {member.name}
                </h3>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team Member Bio Modal */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left">
              <div className="relative w-28 h-36 rounded-xl overflow-hidden shrink-0 shadow-md">
                <Image
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  fill
                  className="object-cover object-top"
                />
              </div>

              <div className="space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                  {selectedMember.role}
                </span>
                <h3 className="text-xl font-bold text-slate-900">{selectedMember.name}</h3>
                <p className="text-xs text-slate-500 font-medium">
                  {selectedMember.exp} • {selectedMember.location}
                </p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 space-y-3 text-left">
              <div>
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block mb-1">
                  Core Specialization
                </span>
                <p className="text-xs text-blue-700 bg-blue-50/70 p-2.5 rounded-lg font-medium">
                  {selectedMember.specialization}
                </p>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block mb-1">
                  Executive Bio
                </span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {selectedMember.bio}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
