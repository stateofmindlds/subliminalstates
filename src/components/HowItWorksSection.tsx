import { useTemplate } from "@/hooks/useTemplate";
import iconBrain from "@/assets/icon-brain.png";
import iconHeadphones from "@/assets/icon-headphones.png";
import iconTransform from "@/assets/icon-transform.png";

const iconMap: Record<string, string> = {
  brain: iconBrain,
  headphones: iconHeadphones,
  transform: iconTransform,
};

export const HowItWorksSection = () => {
  const template = useTemplate();
  const { howItWorks } = template;

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          {howItWorks.headline}
        </h2>
        <p className="text-center text-muted-foreground mb-16 text-lg">
          {howItWorks.subheadline}
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {howItWorks.steps.map((step, index) => (
            <div 
              key={index}
              className="bg-card rounded-2xl p-8 shadow-card border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-glow text-center group"
            >
              <div className="w-20 h-20 mx-auto mb-6 relative">
                <img 
                  src={iconMap[step.icon]} 
                  alt={step.title}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 blur-xl bg-primary/20 group-hover:bg-primary/40 transition-all duration-300"></div>
              </div>
              
              <h3 className="text-xl font-semibold mb-3">
                {step.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
