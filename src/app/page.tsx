import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { ProblemsSection } from "@/components/problems-section";
import { AboutSection } from "@/components/about-section";
import { ToolsSection } from "@/components/tools-section";
import { CasesSection } from "@/components/cases-section";
import { ExamplesSection } from "@/components/examples-section";
import { GoogleReviewsSection } from "@/components/google-reviews-section";
import { ProcessPortal } from "@/components/process-portal";
import { GuidesFaqSection } from "@/components/guides-faq-section";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function Home() {
  return (
    <main id="contenido-principal" tabIndex={-1} className="min-h-screen bg-white font-body selection:bg-accent selection:text-white">
      <Navbar />
      <Hero />
      <ProblemsSection />
      <AboutSection />
      <ToolsSection />
      <CasesSection />
      <ExamplesSection />
      <GoogleReviewsSection />
      <ProcessPortal />
      <GuidesFaqSection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
