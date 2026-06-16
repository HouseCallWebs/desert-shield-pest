import type { Metadata } from "next";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ServicesGrid from "@/components/ServicesGrid";
import WhyChooseUs from "@/components/WhyChooseUs";
import ServiceAreasSection from "@/components/ServiceAreasSection";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Desert Shield Pest Control | Albuquerque Pest Control Experts",
  description:
    "Albuquerque's #1 pest control company. We eliminate scorpions, termites, rodents, roaches, bed bugs, ants, and spiders. Licensed, insured, veteran owned. Same-day service available. Call (505) 555-0142.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <WhyChooseUs />
      <Testimonials />
      <ServiceAreasSection />
      <ContactForm />
    </>
  );
}
