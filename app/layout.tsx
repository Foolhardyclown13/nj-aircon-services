import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { BUSINESS, SERVICE_AREAS, SERVICE_CATEGORIES } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://njairconservices.com"),
  title: "Aircon Cleaning in General Santos City (GenSan) | NJ Aircon Services",
  description:
    "Professional aircon cleaning and repair in General Santos City. NJ Aircon Services — affordable rates and experienced technicians, also serving Alabel, Malapatan, and Polomolok.",
  keywords: [
    "aircon cleaning General Santos City",
    "aircon cleaning GenSan",
    "aircon repair General Santos City",
    "aircon cleaning Alabel",
    "aircon cleaning Sarangani",
    "aircon maintenance GenSan",
    "aircon cleaning Polomolok",
    "aircon cleaning Malapatan",
    "aircon service Sarangani Province",
  ],
  alternates: {
    canonical: "https://njairconservices.com/",
  },
  openGraph: {
    title:
      "Aircon Cleaning in General Santos City (GenSan) | NJ Aircon Services",
    description:
      "Professional aircon cleaning and repair in General Santos City, Alabel, Malapatan, and Polomolok. Affordable rates, experienced technicians.",
    type: "website",
    locale: "en_PH",
    siteName: "NJ Aircon Services",
    images: [
      {
        url: "/images/ac-cleaning-1.jpg",
        width: 1200,
        height: 630,
        alt: "Professional aircon cleaning service in General Santos City",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BUSINESS.name,
  url: "https://njairconservices.com/",
  telephone: "+639385032512",
  areaServed: [...SERVICE_AREAS.map((area) => area.name), "Sarangani Province", "South Cotabato"],
  priceRange: "₱₱",
  image: "https://njairconservices.com/images/logo.png",
  description:
    "Professional window type and split type aircon cleaning services in General Santos City, Alabel, Malapatan, and Polomolok.",
  openingHours: BUSINESS.openingHoursSchema,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Aircon Cleaning Services",
    itemListElement: [
      ...SERVICE_CATEGORIES.map((service) => `${service.name} Aircon Cleaning`),
      "Aircon Repair and Check-Up",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${poppins.variable}`}>
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-TYFPWG0XW8"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-TYFPWG0XW8');
          `}
        </Script>
      </body>
    </html>
  );
}
