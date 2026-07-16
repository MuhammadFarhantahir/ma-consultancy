import type { Metadata, Viewport } from "next";
import { Great_Vibes, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import TopBar from "@/components/TopBar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { IS_PREVIEW, SITE } from "@/lib/site";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  weight: "400",
  variable: "--font-great-vibes",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default:
      "MA Consultant — Visa & Immigration Services in Pakistan | USA, Canada, Australia, Europe & New Zealand",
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
  robots: IS_PREVIEW ? { index: false, follow: false } : undefined,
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
  themeColor: "#16305e",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  alternateName: "MA Consultancy",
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
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${greatVibes.variable}`}
    >
      <body className="antialiased">
        <TopBar />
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
