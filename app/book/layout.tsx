import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Aircon Cleaning in General Santos City | NJ Aircon Services",
  description:
    "Book aircon cleaning online in General Santos City, Alabel, Malapatan, and Polomolok. Choose your aircon type and HP, see the price, and pick a schedule.",
  alternates: { canonical: "https://njairconservices.com/book" },
};

export default function BookLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
