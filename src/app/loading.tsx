import React from "react";

export default function Loading() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-3 border-blue-100 border-t-[#1e4cd6] rounded-full animate-spin" />
        <span className="text-xs font-semibold text-slate-500 tracking-wide">
          Loading SIFRA TECH Enterprise Cloud...
        </span>
      </div>
    </div>
  );
}
