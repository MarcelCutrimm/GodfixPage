import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { HowItWorks } from "@/components/HowItWorks";
import { Warranty } from "@/components/Warranty";
import { QuoteForm } from "@/components/QuoteForm";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { JsonLd } from "@/components/JsonLd";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Header />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <Warranty />
        <QuoteForm />
        <Location />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
