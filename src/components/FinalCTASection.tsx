import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useTemplate } from "@/hooks/useTemplate";

export const FinalCTASection = () => {
  const template = useTemplate();
  const { finalCTA } = template;

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl p-8 md:p-12 shadow-glow border border-primary/40 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            {finalCTA.headline.line1}<br />
            {finalCTA.headline.line2}
          </h2>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {finalCTA.subheadline}
          </p>

          <div className="bg-card/80 backdrop-blur rounded-2xl p-6 mb-8 max-w-md mx-auto">
            <div className="mb-4">
              <div className="text-5xl font-bold bg-gradient-glow bg-clip-text text-transparent mb-2">
                {finalCTA.pricing.installments}
              </div>
              <div className="text-muted-foreground">
                {finalCTA.pricing.frequency}
              </div>
            </div>
            
            <ul className="space-y-3 text-left mb-6">
              {finalCTA.benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary-glow flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <Button 
            variant="hero" 
            size="xl"
            className="animate-glow-pulse"
            asChild
          >
            <a href={finalCTA.ctaButton.action} target="_blank" rel="noopener noreferrer">
              {finalCTA.ctaButton.text}
            </a>
          </Button>

          <p className="text-sm text-muted-foreground mt-6">
            {finalCTA.guarantee}
          </p>
        </div>
      </div>
    </section>
  );
};
