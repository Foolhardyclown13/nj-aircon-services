import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Aircon Cleaning in Alabel & GenSan | NJ Aircon Services",
  description:
    "Book aircon cleaning online in Alabel, General Santos City, Malapatan, and Polomolok. Choose your aircon type and HP, see the price, and pick a schedule.",
  alternates: { canonical: "https://www.njairconservices.com/book" },
};

export default function BookLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
