"use client";

import React from "react";

export function PartnerStrip() {
  const partners = [
    { type: "techlogo", label: "TECHLOGO" },
    { type: "oracle", label: "ORACLE" },
    { type: "techlogo", label: "TECHLOGO" },
    { type: "oracle", label: "ORACLE" },
    { type: "techlogo", label: "TECHLOGO" },
    { type: "oracle", label: "ORACLE" },
  ];

  return (
    <div className="w-full bg-[#f8fafd] border-y border-slate-200/80 py-5 overflow-hidden relative select-none">
      {/* Subtle backdrop gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 via-slate-50/20 to-blue-50/50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {/* Infinite marquee for partners */}
        <div className="flex w-max animate-marquee">
          {[...partners, ...partners].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 mx-10 text-slate-400 hover:text-[#081b47] opacity-80 hover:opacity-100 transition-all duration-200"
            >
              {item.type === "techlogo" ? (
                <div className="flex items-center gap-2.5">
                  {/* 3x3 rounded dot matrix logo mark */}
                  <div className="grid grid-cols-3 gap-1 w-5 h-5">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <span key={i} className="w-1.5 h-1.5 rounded-full bg-current" />
                    ))}
                  </div>
                  <span className="font-extrabold tracking-widest text-sm sm:text-base font-sans">
                    TECHLOGO
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2.5">
                  {/* Oracle Stadium Oval Logo Mark */}
                  <div className="w-7 h-3.5 rounded-full border-2 border-current flex items-center justify-center">
                    <div className="w-3.5 h-1.5 rounded-full border border-current" />
                  </div>
                  <span className="font-black tracking-[0.2em] text-sm sm:text-base font-sans">
                    ORACLE
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
