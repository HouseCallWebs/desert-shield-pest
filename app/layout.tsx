import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Desert Shield Pest Control | Albuquerque, NM",
    template: "%s | Desert Shield Pest Control",
  },
  description:
    "Albuquerque's trusted pest control experts. Licensed, insured, and veteran owned. Same-day service for scorpions, termites, rodents, roaches, and more. Call (505) 555-0142.",
  keywords: [
    "pest control Albuquerque",
    "exterminator Albuquerque NM",
    "scorpion control Albuquerque",
    "termite treatment Albuquerque",
    "rodent control New Mexico",
    "bed bug treatment Albuquerque",
    "pest control Rio Rancho",
    "pest control Santa Fe NM",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Desert Shield Pest Control",
    title: "Desert Shield Pest Control | Albuquerque, NM",
    description:
      "Protecting Albuquerque homes from scorpions, termites, rodents, and more. Licensed, veteran owned, same-day service available.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
