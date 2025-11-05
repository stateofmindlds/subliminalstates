import { useTemplate } from "@/hooks/useTemplate";
import energyImage from "@/assets/energy-transformation.jpg";

export const PowerSection = () => {
  const template = useTemplate();
  const { powerSection } = template;

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {powerSection.headline}
            </h2>
            
            {powerSection.paragraphs.map((paragraph, index) => (
              <p 
                key={index}
                className="text-lg text-muted-foreground leading-relaxed mb-6 last:mb-0"
                dangerouslySetInnerHTML={{ __html: paragraph }}
              />
            ))}
          </div>

          <div className="order-1 md:order-2">
            <div className="relative rounded-3xl overflow-hidden shadow-glow border border-primary/30">
              <img 
                src={energyImage} 
                alt="Transformação energética"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
