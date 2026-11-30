"use client";

import React from "react";

export function ModuleTicker() {
  const modules = [
    "Oracle EBS",
    "Oracle Fusion Cloud",
    "OIC Middleware",
    "VBCS & Redwood",
    "OTBI & Power BI",
    "SCM & Manufacturing",
    "HCM & HRMS",
    "Oracle Financials",
    "Oracle PPM (Projects)",
    "EPM & Planning",
    "Enterprise AI Tools",
    "Oracle Cloud Infrastructure",
  ];

  return (
    <div className="relative w-full bg-[#1e4cd6] text-white py-3.5 overflow-hidden shadow-inner border-y border-blue-400/20 pause-hover select-none">
      <div className="[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="flex w-max animate-marquee">
          {/* Double array for seamless infinite marquee loop */}
          {[...modules, ...modules, ...modules].map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 mx-6 text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-200" />
              <span className="hover:text-blue-200 transition-colors cursor-default">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
