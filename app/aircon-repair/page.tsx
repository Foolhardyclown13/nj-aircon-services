import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BUSINESS, REPAIR, SERVICE_AREAS } from "@/lib/constants";

const PAGE_URL = "https://www.njairconservices.com/aircon-repair";
const TITLE = "Aircon Repair in Alabel & General Santos City | NJ Aircon Services";
const DESCRIPTION = `Aircon not cooling, leaking, or not turning on? Book an aircon check-up for ₱${REPAIR.checkUpFee} in Alabel, General Santos City, Malapatan, and Polomolok.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "aircon repair Alabel",
    "aircon repair General Santos City",
    "aircon repair GenSan",
    "aircon repair Sarangani",
    "aircon check-up General Santos City",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    locale: "en_PH",
    siteName: BUSINESS.name,
    images: [
      {
        url: "/images/ac-cleaning-4.jpg",
        alt: "NJ Aircon Services technicians checking a split type aircon outdoor unit",
      },
    ],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Aircon Repair and Check-Up",
  serviceType: "Aircon repair",
  url: PAGE_URL,
  provider: {
    "@type": "LocalBusiness",
    name: BUSINESS.name,
    telephone: BUSINESS.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Alabel",
      addressRegion: "Sarangani Province",
      addressCountry: "PH",
    },
  },
  areaServed: SERVICE_AREAS.map((area) => area.name),
  offers: {
    "@type": "Offer",
    name: "Aircon check-up / diagnosis",
    price: REPAIR.checkUpFee,
    priceCurrency: "PHP",
  },
};

function ContactButtons() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <a
        href={`tel:${BUSINESS.phone.replace(/-/g, "")}`}
        className="bg-primary hover:bg-sky-600 text-white font-poppins font-bold px-8 py-4 rounded-2xl transition-colors text-center"
      >
        Call Us Now: {BUSINESS.phone}
      </a>
      <a
        href={BUSINESS.facebookMessengerUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-navy hover:bg-slate-800 text-white font-poppins font-bold px-8 py-4 rounded-2xl transition-colors text-center"
      >
        Message on Facebook
      </a>
    </div>
  );
}

export default function AirconRepairPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 bg-light-blue">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-poppins font-extrabold text-4xl sm:text-5xl text-navy mb-4">
            Aircon Repair in Alabel &amp; General Santos City
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
            Aircon not cooling, leaking, or not turning on? We&apos;ll check your
            unit, find the problem, and tell you what it needs.
          </p>
          <ContactButtons />
        </div>
      </section>

      {/* Check-up fee */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/images/ac-cleaning-4.jpg"
              alt="Technicians checking a split type aircon outdoor unit in Sarangani Province"
              fill
              className="object-cover"
            />
          </div>
          <div className="bg-light-blue rounded-2xl p-7 border border-sky-100">
            <h2 className="font-poppins font-extrabold text-2xl text-navy mb-2">
              Aircon Check-Up / Diagnosis
            </h2>
            <p className="font-poppins font-extrabold text-primary text-5xl mb-5">
              ₱{REPAIR.checkUpFee.toLocaleString()}
            </p>
            <ul className="list-disc pl-5 flex flex-col gap-2 text-gray-600 leading-relaxed">
              {REPAIR.feeNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Common problems */}
      <section className="py-20 bg-navy">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-poppins font-extrabold text-3xl sm:text-4xl text-white text-center mb-12">
            Signs Your Aircon Needs a Check-Up
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {REPAIR.problems.map((problem) => (
              <div key={problem.title} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="font-poppins font-bold text-white mb-2">{problem.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{problem.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-poppins font-extrabold text-3xl sm:text-4xl text-navy text-center mb-12">
            How It Works
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REPAIR.steps.map((step, index) => (
              <li key={step.title} className="bg-light-blue rounded-2xl p-7">
                <span className="font-poppins font-extrabold text-primary text-3xl">{index + 1}</span>
                <h3 className="font-poppins font-bold text-navy text-lg mt-2 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </li>
            ))}
          </ol>
          <p className="text-center text-gray-600 mt-10">
            Only need a cleaning?{" "}
            <Link href="/services" className="text-primary hover:underline font-semibold">
              See our aircon cleaning prices
            </Link>
            .
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-light-blue text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-poppins font-extrabold text-3xl text-navy mb-4">
            Book an Aircon Check-Up
          </h2>
          <p className="text-gray-600 mb-8">
            Serving {SERVICE_AREAS.map((area) => area.name).join(", ")}. Tell us your
            aircon type and what&apos;s wrong, and we&apos;ll set a schedule with you.
          </p>
          <ContactButtons />
        </div>
      </section>

      <Footer />
    </main>
  );
}
