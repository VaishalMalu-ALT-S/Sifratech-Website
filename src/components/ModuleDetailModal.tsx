"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, ArrowRight } from "lucide-react";
import { OracleProductItem } from "./OracleProductsSection";

interface ModuleDetailModalProps {
  product: OracleProductItem | null;
  onClose: () => void;
  onRequestWalkthrough: (moduleTitle: string) => void;
}

export function ModuleDetailModal({
  product,
  onClose,
  onRequestWalkthrough,
}: ModuleDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in zoom-in-95 duration-200 overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6 space-y-1">
          <span className="text-[11px] font-bold text-[#1e4cd6] uppercase tracking-wider bg-blue-50 px-3 py-0.5 rounded-full border border-blue-200/80 inline-block mb-1">
            Oracle Specialization Deck
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {product.title}
          </h3>
          <p className="text-xs text-slate-500 font-normal">
            {product.subtitle}
          </p>
        </div>

        {/* Description */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed mb-5">
          {product.description}
        </div>

        {/* Two Columns: Modules Included & Key Deliverables */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Core Modules Covered
            </h4>
            <div className="space-y-1.5">
              {product.modules.map((mod, idx) => (
                <div
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-blue-50/60 text-blue-900 border border-blue-100 text-xs font-medium"
                >
                  {mod}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Standard Deliverables
            </h4>
            <div className="space-y-1.5">
              {product.deliverables.map((deliv, idx) => (
                <div
                  key={idx}
                  className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed"
                >
                  {deliv}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Regional GCC Compliance Tag */}
        {product.gccCompliance && (
          <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-emerald-800 text-xs mb-6">
            <span className="font-medium">
              <strong className="font-bold">Middle East Compliance:</strong> {product.gccCompliance}
            </span>
          </div>
        )}

        {/* Actions */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
          {product.slug ? (
            <Link
              href={`/what-we-offer/${product.slug}`}
              onClick={onClose}
              className="text-xs font-bold text-[#1e4cd6] hover:text-[#081b47] flex items-center gap-1.5 transition-colors"
            >
              <span>Explore Dedicated Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-full text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onRequestWalkthrough(product.title);
              }}
              className="w-full sm:w-auto bg-[#081b47] hover:bg-[#1e4cd6] text-white font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-full transition-all shadow-md shadow-blue-950/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Request Walkthrough
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
