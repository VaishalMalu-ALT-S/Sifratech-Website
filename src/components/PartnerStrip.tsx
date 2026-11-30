"use client";

import React from "react";

export function PartnerStrip() {
  const credentials = [
    { code: "ORCL-01", label: "ORACLE CLOUD PRACTICE" },
    { code: "TAX-02", label: "ZATCA PHASE 2 CERTIFIED" },
    { code: "UAE-03", label: "FTA CORPORATE TAX ALIGNED" },
    { code: "OCI-04", label: "OCI ARCHITECTURE" },
    { code: "GOV-05", label: "WPS & GOSI COMPLIANCE" },
    { code: "GCC-06", label: "DUBAI • RIYADH • DOHA" },
  ];

  return (
    <div className="w-full bg-[#f8f9fb] border-y border-slate-200 py-3.5 overflow-hidden relative select-none">
      <div className="max-w-7xl mx-auto px-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {/* Infinite marquee for enterprise practice standards */}
        <div className="flex w-max animate-marquee">
          {[...credentials, ...credentials, ...credentials].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2.5 mx-8 text-slate-500 font-mono text-xs uppercase tracking-widest"
            >
              <span className="w-1.5 h-1.5 rounded-xs bg-[#081b47]" />
              <span className="font-semibold text-slate-800">{item.label}</span>
              <span className="text-slate-300">/</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
