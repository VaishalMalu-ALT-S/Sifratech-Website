import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIFRA TECH | Oracle ERP, AI Solutions & Digital Transformation — UAE, Qatar, KSA",
  description:
    "End-to-end Oracle implementation and support for enterprises across UAE, Qatar, and KSA — delivered by specialists in Oracle Fusion Cloud, EBS, OIC, and Enterprise AI.",
  keywords: [
    "Oracle ERP Middle East",
    "Oracle Fusion Cloud UAE",
    "Oracle EBS Dubai",
    "Oracle Implementation Partner Qatar",
    "Oracle KSA",
    "Sifra Tech",
    "Enterprise AI Solutions",
    "OIC Middleware",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
