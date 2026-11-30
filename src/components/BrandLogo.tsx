import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
  showTagline?: boolean;
}

export function BrandLogo({ variant = "light", className = "" }: BrandLogoProps) {
  const isLight = variant === "light";
  const strokeColor = isLight ? "#93c5fd" : "#1e40af";
  const fillColor = isLight ? "#3b82f6" : "#1d4ed8";
  const textColor = isLight ? "#ffffff" : "#0f172a";

  return (
    <div className={`flex flex-col items-start select-none ${className}`}>
      {/* Decorative horizontal emblem mark matching reference */}
      <div className="flex items-center gap-1.5 mb-0.5">
        <svg width="48" height="14" viewBox="0 0 60 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Left horizontal whisker */}
          <line x1="0" y1="8" x2="16" y2="8" stroke={strokeColor} strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="16" cy="8" r="1.5" fill={fillColor} />

          {/* Central diamond cluster */}
          <path d="M24 8L30 2L36 8L30 14L24 8Z" stroke={strokeColor} strokeWidth="1.2" fill="none" />
          <path d="M27 8L30 5L33 8L30 11L27 8Z" fill={fillColor} />
          <circle cx="21" cy="8" r="1" fill={strokeColor} />
          <circle cx="39" cy="8" r="1" fill={strokeColor} />

          {/* Right horizontal whisker */}
          <circle cx="44" cy="8" r="1.5" fill={fillColor} />
          <line x1="44" y1="8" x2="60" y2="8" stroke={strokeColor} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>

      {/* Brand Text */}
      <span
        className="font-bold tracking-[0.22em] text-sm uppercase leading-none"
        style={{ color: textColor, letterSpacing: "0.22em" }}
      >
        SIFRA TECH
      </span>
    </div>
  );
}
