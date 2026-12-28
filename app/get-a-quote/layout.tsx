import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get an Aircon Cleaning Quote | NJ Aircon Services",
  description:
    "Request an aircon cleaning quote for your home or business in Alabel, General Santos City, Malapatan, and Polomolok, Sarangani Province.",
  alternates: { canonical: "https://www.njairconservices.com/get-a-quote" },
};

export default function GetAQuoteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
