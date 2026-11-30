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
    <div className="w-full bg-[#071d57] border-y border-blue-500/20 py-6 overflow-hidden relative select-none">
      {/* Background glow lines */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-blue-500/10 to-blue-900/20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {/* Infinite marquee for partners */}
        <div className="flex w-max animate-marquee">
          {[...partners, ...partners].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 mx-8 opacity-80 hover:opacity-100 transition-opacity"
            >
              {item.type === "techlogo" ? (
                <div className="flex items-center gap-2.5 text-white">
                  {/* 3x3 rounded dot matrix logo mark matching reference */}
                  <div className="grid grid-cols-3 gap-1 w-6 h-6">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <span key={i} className="w-1.5 h-1.5 rounded-full bg-white" />
                    ))}
                  </div>
                  <span className="font-extrabold tracking-widest text-base sm:text-lg">
                    TECHLOGO
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2.5 text-white">
                  {/* Oracle Stadium Oval Logo Mark matching reference */}
                  <div className="w-8 h-4 rounded-full border-2 border-white flex items-center justify-center">
                    <div className="w-4 h-1.5 rounded-full border border-white" />
                  </div>
                  <span className="font-black tracking-[0.2em] text-base sm:text-lg font-sans">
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
