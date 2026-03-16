import Hero from "@/components/Hero";
import TransformationSlider from "@/components/TransformationSlider";
import MacrosCalculator from "@/components/MacrosCalculator";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-background)]">
      <Hero />
      
      <TransformationSlider 
        beforeImage="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop"
        afterImage="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop"
        duration="12 أسبوع"
      />
      
      <MacrosCalculator />
      <Pricing />
      <Testimonials />
      <FAQ />
      
      <FloatingWhatsApp />
      <Footer />
    </main>
  );
}
