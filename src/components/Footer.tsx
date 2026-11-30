"use client";

import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import {
  Linkedin,
  Twitter,
  Facebook,
  Youtube,
  MessageCircle,
} from "lucide-react";

interface FooterProps {
  onOpenBookCall?: () => void;
}

export function Footer({ onOpenBookCall }: FooterProps) {
  const handleContactClick = (e: React.MouseEvent) => {
    if (onOpenBookCall) {
      e.preventDefault();
      onOpenBookCall();
    }
  };

  return (
    <footer id="footer" className="bg-white border-t border-slate-200 text-slate-700 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-200">
          {/* Left Column: Brand & Tagline & Socials */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo variant="dark" showTagline />
            </Link>

            <p className="text-xs sm:text-sm text-slate-500 max-w-sm leading-relaxed font-normal">
              Delivering world-class enterprise AI, Oracle Fusion Cloud, and Digital Transformation solutions across UAE, Saudi Arabia, and Qatar.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2 text-slate-400">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center hover:text-blue-600 hover:border-blue-400 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center hover:text-blue-600 hover:border-blue-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center hover:text-blue-600 hover:border-blue-400 transition-colors"
                aria-label="X Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center hover:text-red-600 hover:border-red-400 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center hover:text-emerald-600 hover:border-emerald-400 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Practices & Services */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Offerings
            </h4>
            <ul className="space-y-2 text-xs text-slate-500">
              <li>
                <Link href="/what-we-offer" className="hover:text-blue-600 transition-colors">
                  Oracle ERP Cloud
                </Link>
              </li>
              <li>
                <Link href="/ai-solutions" className="hover:text-blue-600 transition-colors">
                  AI Solutions
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-blue-600 transition-colors">
                  Sectors &amp; Industries
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-blue-600 transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/what-we-offer/middleware-oic" className="hover:text-blue-600 transition-colors">
                  Middleware &amp; OIC
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Company
            </h4>
            <ul className="space-y-2 text-xs text-slate-500">
              <li>
                <Link href="/#about-us" className="hover:text-blue-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-blue-600 transition-colors">
                  Careers (Hiring)
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-blue-600 transition-colors">
                  Insights &amp; Research
                </Link>
              </li>
              <li>
                <Link href="/gcc-compliance" className="hover:text-blue-600 transition-colors">
                  GCC Compliance
                </Link>
              </li>
              <li>
                <Link href="/book-a-call" onClick={handleContactClick} className="hover:text-blue-600 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Locations */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Locations &amp; Inquiries
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-500">
              <li>
                <Link
                  href="/book-a-call"
                  onClick={handleContactClick}
                  className="font-medium text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Schedule Executive Briefing →
                </Link>
              </li>
              <li className="pt-1 text-slate-700 font-semibold">
                info@sifratech.com
              </li>
              <li className="text-slate-600">
                Dubai Internet City, Building 3, Level 4, Dubai, UAE
              </li>
              <li className="text-slate-600">
                Al Olaya District, King Fahd Road, Riyadh, KSA
              </li>
              <li className="text-slate-600">
                West Bay, Tornado Tower, Doha, Qatar
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© Copyright by Sifratech. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <Link href="/privacy-policy" className="hover:text-slate-600 transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms-of-service" className="hover:text-slate-600 transition-colors">
              Terms of Service
            </Link>
            <span>•</span>
            <Link href="/gcc-compliance" className="hover:text-slate-600 transition-colors">
              GCC Compliance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
