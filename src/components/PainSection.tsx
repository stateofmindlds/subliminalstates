import { useTemplate } from "@/hooks/useTemplate";

export const PainSection = () => {
  const template = useTemplate();
  const { painSection } = template;

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="bg-card rounded-3xl p-8 md:p-12 shadow-card border border-border/50">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
            {painSection.headline}
          </h2>
          
          {painSection.paragraphs.map((paragraph, index) => (
            <p 
              key={index}
              className="text-lg text-muted-foreground leading-relaxed mb-6 last:mb-0"
              dangerouslySetInnerHTML={{ __html: paragraph }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
