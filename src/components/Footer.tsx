"use client";

import React from "react";
import { BrandLogo } from "./BrandLogo";
import {
  Linkedin,
  Twitter,
  Facebook,
  Youtube,
  MessageCircle,
} from "lucide-react";

interface FooterProps {
  onOpenBookCall: () => void;
}

export function Footer({ onOpenBookCall }: FooterProps) {
  return (
    <footer id="footer" className="bg-white border-t border-slate-200 text-slate-700 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-200">
          {/* Left Column: Brand & Tagline & Socials */}
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo variant="dark" showTagline />

            <p className="text-xs sm:text-sm text-slate-500 max-w-sm leading-relaxed font-normal">
              Delivering world-class enterprise AI, Oracle ERP, and Digital Transformation solutions.
            </p>

            {/* Social Icons matching reference */}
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

          {/* Column 2: Services */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-500">
              <li>
                <a href="#what-we-offer" className="hover:text-blue-600 transition-colors">
                  Oracle ERP
                </a>
              </li>
              <li>
                <a href="#ai-solutions" className="hover:text-blue-600 transition-colors">
                  AI Solutions
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-blue-600 transition-colors">
                  Digital Twin
                </a>
              </li>
              <li>
                <a href="#case-studies" className="hover:text-blue-600 transition-colors">
                  Data Engineering
                </a>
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
                <a href="#about-us" className="hover:text-blue-600 transition-colors">
                  About Us
                </a>
              </li>
              <li id="career">
                <a href="#career" onClick={onOpenBookCall} className="hover:text-blue-600 transition-colors">
                  Careers (Hiring)
                </a>
              </li>
              <li id="events-blogs">
                <a href="#events-blogs" onClick={onOpenBookCall} className="hover:text-blue-600 transition-colors">
                  Events & Blogs
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenBookCall}
                  className="hover:text-blue-600 transition-colors text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Contact
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-500">
              <li>
                <button
                  onClick={onOpenBookCall}
                  className="font-medium text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Get in Touch →
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenBookCall}
                  className="hover:text-blue-600 transition-colors"
                >
                  Request a Consultation
                </button>
              </li>
              <li className="pt-1 text-slate-600">
                info@sifratech.com
              </li>
              <li className="text-slate-600">
                Dubai Internet City, Dubai, UAE
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar matching reference: "© Copyright by Sifratech. All rights reserved." */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© Copyright by Sifratech. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <a href="#" className="hover:text-slate-600 transition-colors">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="#" className="hover:text-slate-600 transition-colors">
              Terms of Service
            </a>
            <span>•</span>
            <a href="#" className="hover:text-slate-600 transition-colors">
              GCC Compliance
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
