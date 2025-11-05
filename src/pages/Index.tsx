import { HeroSection } from "@/components/HeroSection";
import { PainSection } from "@/components/PainSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { ModulesSection } from "@/components/ModulesSection";
import { PowerSection } from "@/components/PowerSection";
import { BonusSection } from "@/components/BonusSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FinalCTASection } from "@/components/FinalCTASection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <PainSection />
      <HowItWorksSection />
      <ModulesSection />
      <PowerSection />
      <BonusSection />
      <TestimonialsSection />
      <FinalCTASection />
      <Footer />
    </main>
  );
};

export default Index;
