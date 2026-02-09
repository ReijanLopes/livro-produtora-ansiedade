
import { HeroSection } from "@/components/hero-section";
import { SymptomsSection } from "@/components/symptoms-section";
import { ContentSection } from "@/components/content-section";

import { SynopsisSection } from "@/components/synopsis-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { PricingSection } from "@/components/pricing-section";
import { AuthorSection } from "@/components/author-section";
import { FAQSection } from "@/components/faq-section";
import { FinalCTASection } from "@/components/final-cta-section";
import { Footer } from "@/components/footer";
import Section from "@/components/section";

// revisar se vai apagar ou manter
// import { Header } from "@/components/header";
// import { ReassuranceSection } from "@/components/reassurance-section";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Section>
        <HeroSection />
      </Section>
      <Section classNameBg="py-16 md:py-24 bg-card">
        <SymptomsSection />
      </Section>
      <Section>
        <ContentSection />
      </Section>
      <Section classNameBg="py-20 bg-muted/30">
        <TestimonialsSection />
      </Section>
      <Section classNameBg="py-20 bg-background">
        <SynopsisSection />
      </Section>
      <Section classNameBg="py-20 bg-muted/30">
        <PricingSection />
      </Section>
      <Section classNameBg="py-20 bg-muted/30">
        <AuthorSection />
      </Section>
      <Section>
        <FAQSection />
      </Section>
      {/* <Section classNameBg="bg-gradient-to-b from-muted/50 to-primary/5 py-24">
        <FinalCTASection />
      </Section> */}

      <Footer />
    </main>
  );
}
