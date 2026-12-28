import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aircon Cleaning Quote in General Santos City | NJ Aircon Services",
  description:
    "Request an aircon cleaning quote for your home or business in General Santos City. Also serving Alabel, Malapatan, and Polomolok.",
  alternates: { canonical: "https://njairconservices.com/get-a-quote" },
};

export default function GetAQuoteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
