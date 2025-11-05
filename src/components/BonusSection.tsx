import { Users, Sparkles, LucideIcon } from "lucide-react";
import { useTemplate } from "@/hooks/useTemplate";

const iconMap: Record<string, LucideIcon> = {
  Users,
  Sparkles,
};

export const BonusSection = () => {
  const template = useTemplate();
  const { bonusSection } = template;

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          {bonusSection.headline}
        </h2>
        <p className="text-center text-muted-foreground mb-16 text-lg">
          {bonusSection.subheadline}
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {bonusSection.items.map((bonus, index) => {
            const Icon = iconMap[bonus.icon];
            return (
              <div 
                key={index}
                className="bg-card rounded-2xl p-8 shadow-card border-2 border-primary/30 hover:border-primary-glow/70 transition-all duration-300 hover:shadow-glow group relative overflow-hidden"
              >
                <div className="absolute top-4 right-4 bg-primary/20 px-3 py-1 rounded-full">
                  <span className="text-sm font-semibold text-primary-glow">{bonus.value}</span>
                </div>
                
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
                  <Icon className="w-8 h-8 text-primary-glow" />
                </div>
                
                <h3 className="text-2xl font-semibold mb-3">
                  {bonus.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {bonus.description}
                </p>
              </div>
            );
          })}
        </div>
        
        <div className="text-center mt-8">
          <p className="text-lg font-semibold">
            <span className="text-muted-foreground line-through mr-2">Valor total dos bônus: R$ 294</span>
            <span className="text-primary-glow">GRÁTIS para você</span>
          </p>
        </div>
      </div>
    </section>
  );
};
