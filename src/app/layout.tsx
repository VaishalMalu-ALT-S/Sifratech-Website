import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#081b47",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sifratech.com"),
  title: {
    default: "SIFRA TECH | Oracle ERP, AI Solutions & Digital Transformation — UAE, KSA, Qatar",
    template: "%s | SIFRA TECH",
  },
  description:
    "End-to-end Oracle implementation, EBS migration, and AI solutions for GCC enterprises across UAE, Saudi Arabia, and Qatar. Specialists in Oracle Fusion Cloud, ZATCA Phase 2, UAE Corporate Tax, and OIC Middleware.",
  keywords: [
    "Oracle ERP Middle East",
    "Oracle Fusion Cloud UAE",
    "Oracle EBS Dubai",
    "ZATCA Phase 2 XML Oracle",
    "UAE Corporate Tax Oracle GL",
    "Oracle Implementation Partner Qatar",
    "Oracle Partner Saudi Arabia",
    "Sifra Tech",
    "Enterprise AI Solutions GCC",
    "OIC Middleware Banking Integration",
    "Oracle PPM FIDIC Construction",
    "Oracle HCM UAE WPS Saudi GOSI",
  ],
  authors: [{ name: "SIFRA TECH Enterprise Advisory" }],
  creator: "SIFRA TECH",
  publisher: "SIFRA TECH FZ-LLC",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/icon.svg" }],
  },
  openGraph: {
    title: "SIFRA TECH | Oracle ERP, Middle East. Done right.",
    description:
      "End-to-end Oracle Fusion Cloud & EBS implementations for sovereign entities and conglomerates across UAE, KSA, and Qatar. $5B+ client revenue supported.",
    url: "https://sifratech.com",
    siteName: "SIFRA TECH",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "/assets/hero-themes/0987y6t.jpg",
        width: 1200,
        height: 630,
        alt: "SIFRA TECH Oracle ERP & Enterprise AI Middle East",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SIFRA TECH | Oracle ERP & Enterprise AI — Middle East",
    description:
      "Senior architect-led Oracle Fusion Cloud, EBS, and AI transformation across Dubai, Riyadh, and Doha.",
    images: ["/assets/hero-themes/0987y6t.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://sifratech.com",
  },
};

// AEO & GEO Structured JSON-LD Data for AI Answer Engines & Search Engines
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://sifratech.com/#organization",
      name: "SIFRA TECH",
      alternateName: "Sifra Tech Enterprise Consulting",
      url: "https://sifratech.com",
      logo: "https://sifratech.com/icon.svg",
      description:
        "Senior-led Oracle ERP implementation, migration, and enterprise AI consultancy serving the United Arab Emirates, Kingdom of Saudi Arabia, and Qatar.",
      areaServed: ["AE", "SA", "QA", "OM", "KW", "BH"],
      sameAs: [
        "https://www.linkedin.com/company/sifratech",
        "https://x.com/sifratech",
      ],
      address: [
        {
          "@type": "PostalAddress",
          streetAddress: "Building 3, Level 4, Dubai Internet City",
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
        {
          "@type": "PostalAddress",
          streetAddress: "King Fahd Road, Al Olaya District",
          addressLocality: "Riyadh",
          addressCountry: "SA",
        },
        {
          "@type": "PostalAddress",
          streetAddress: "Tornado Tower, West Bay",
          addressLocality: "Doha",
          addressCountry: "QA",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Oracle Cloud & AI Consulting Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Oracle Fusion Cloud Implementation",
              description: "Full lifecycle ERP, HCM, and SCM deployment for GCC enterprises.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "ZATCA Phase 2 E-Invoicing Clearance",
              description: "Automated UBL 2.1 XML and CSID integration with GAZT Fatoora portal.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "UAE Corporate Tax Chart of Accounts Architecture",
              description: "Configuration of Oracle Financials for UAE FTA 9% corporate tax regime.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Oracle Integration Cloud (OIC) Middleware",
              description: "Host-to-host banking and enterprise API integrations with GCC financial institutions.",
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://sifratech.com/#website",
      url: "https://sifratech.com",
      name: "SIFRA TECH",
      publisher: {
        "@id": "https://sifratech.com/#organization",
      },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
