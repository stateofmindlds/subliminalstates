import { Heart, Sparkles, DollarSign, Brain, Zap, Flower, LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTemplate } from "@/hooks/useTemplate";

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  Heart,
  Zap,
  DollarSign,
  Brain,
  Flower,
};

export const ModulesSection = () => {
  const template = useTemplate();
  const { modules } = template;

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          {modules.headline}
        </h2>
        <p className="text-center text-muted-foreground mb-16 text-lg">
          {modules.subheadline}
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {modules.items.map((module, index) => {
            const Icon = iconMap[module.icon];
            return (
              <div 
                key={index}
                className="bg-card rounded-2xl p-6 shadow-card border border-primary/20 hover:border-primary-glow/60 transition-all duration-300 hover:shadow-glow group"
              >
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  <Icon className="w-6 h-6 text-primary-glow" />
                </div>
                
                <h3 className="text-xl font-semibold mb-2">
                  {module.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {module.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Button variant="glow" size="lg" asChild>
            <a href={modules.ctaButton.action} target="_blank" rel="noopener noreferrer">
              {modules.ctaButton.text}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
