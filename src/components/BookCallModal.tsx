"use client";

import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { X } from "lucide-react";

interface BookCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTopic?: string;
}

export function BookCallModal({
  isOpen,
  onClose,
  initialTopic = "Oracle Fusion Cloud & AI Discovery",
}: BookCallModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    region: "UAE",
    module: initialTopic,
    timeline: "1-3 Months",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Sync dynamic topic selection when modal opens from different sections
  useEffect(() => {
    if (isOpen && initialTopic) {
      setFormData((prev) => ({ ...prev, module: initialTopic }));
    }
  }, [isOpen, initialTopic]);

  // Escape key & body scroll lock for frictionless UX
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSubmitted(false);
        onClose();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.company.trim()) {
      setError("Please fill in your name, work email, and company.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    }, 500);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200"
      onClick={handleReset}
    >
      <div
        className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in zoom-in-95 duration-200 overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="mb-6 space-y-1">
              <span className="inline-block bg-blue-50 text-[#1e4cd6] border border-blue-200/80 text-[11px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full mb-1">
                Executive Discovery Call
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Architect Your Oracle Transformation
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-normal">
                Schedule a 30-minute strategic consultation with our GCC Oracle enterprise architects.
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-xs font-medium border border-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tariq Mansoor"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@enterprise.ae"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Company or Entity"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Middle East Region
                  </label>
                  <select
                    value={formData.region}
                    onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 bg-white"
                  >
                    <option value="UAE">United Arab Emirates (UAE)</option>
                    <option value="KSA">Kingdom of Saudi Arabia (KSA)</option>
                    <option value="Qatar">Qatar</option>
                    <option value="Oman">Oman / Kuwait / Bahrain</option>
                    <option value="Other">Other Region</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Primary Interest / Module
                  </label>
                  <select
                    value={formData.module}
                    onChange={(e) => setFormData({ ...formData, module: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 bg-white"
                  >
                    <option value="Oracle Fusion Cloud Migration">Oracle Fusion Cloud Migration</option>
                    <option value="Oracle EBS Support & Upgrades">Oracle EBS Support & Upgrades</option>
                    <option value="Supply Chain & Manufacturing (SCM)">Supply Chain & Manufacturing (SCM)</option>
                    <option value="HCM & Localized GCC Payroll">HCM & Localized GCC Payroll</option>
                    <option value="Oracle PPM (Project Management)">Oracle PPM (Project Management)</option>
                    <option value="OIC Middleware & Integrations">OIC Middleware & Integrations</option>
                    <option value="Enterprise AI Solutions">Enterprise AI Solutions</option>
                    <option value="ZATCA Phase 2 & Tax Compliance">ZATCA Phase 2 & Tax Compliance</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Estimated Timeline
                  </label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 bg-white"
                  >
                    <option value="Immediate (< 1 Month)">Immediate (&lt; 1 Month)</option>
                    <option value="1-3 Months">1 - 3 Months</option>
                    <option value="3-6 Months">3 - 6 Months</option>
                    <option value="Next Fiscal Year">Next Fiscal Year</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Project Notes or Specific Objectives
                </label>
                <textarea
                  rows={3}
                  placeholder="Outline key pain points, existing ERP version, or compliance requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#081b47] hover:bg-[#1e4cd6] disabled:bg-slate-300 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-full transition-all duration-200 shadow-md shadow-blue-950/15 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  {loading ? "Confirming Appointment..." : "Confirm Discovery Session"}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center space-y-4">
            <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Discovery Call Confirmed
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
              Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>. A senior Oracle solution architect from our{" "}
              <span className="font-semibold text-slate-900">{formData.region}</span> practice has received your request and will reach out to{" "}
              <span className="font-semibold text-slate-900">{formData.email}</span> within 4 business hours with calendar invites and technical scope notes.
            </p>

            <div className="pt-4">
              <button
                onClick={handleReset}
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-6 py-2.5 rounded-full transition-colors"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
