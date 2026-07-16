import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { SITE } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default:
      "MA Consultancy — Visa Consultants in Pakistan for USA, Canada, Australia, Europe & New Zealand",
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "visa consultant Pakistan",
    "study visa consultant",
    "Canada immigration from Pakistan",
    "Australia skilled migration Pakistan",
    "Schengen visa Pakistan",
    "USA visit visa Pakistan",
    "New Zealand visa Pakistan",
  ],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#05050f",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phoneDisplay,
  serviceType: "Visa and Immigration Consultancy",
  areaServed: "PK",
  address: {
    "@type": "PostalAddress",
    streetAddress: "3rd Floor, Misaq-ul-Mall",
    addressLocality: "Faisalabad",
    addressCountry: "PK",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: SITE.phoneDisplay,
    availableLanguage: ["English", "Urdu"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="antialiased">
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
