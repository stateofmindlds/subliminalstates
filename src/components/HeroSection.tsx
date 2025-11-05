import { Button } from "@/components/ui/button";
import { useTemplate } from "@/hooks/useTemplate";
import heroImage from "@/assets/hero-meditation.jpg";

export const HeroSection = () => {
  const template = useTemplate();
  const { hero } = template;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-glow bg-clip-text text-transparent leading-tight">
          {hero.headline.line1}<br />
          {hero.headline.line2}<br />
          {hero.headline.line3}
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
          {hero.subheadline}
        </p>

        <Button 
          variant="hero" 
          size="xl"
          className="animate-glow-pulse"
          asChild
        >
          <a href={hero.ctaButton.action} target="_blank" rel="noopener noreferrer">
            {hero.ctaButton.text}
          </a>
        </Button>

        <p className="text-sm text-muted-foreground mt-6">
          {hero.trustText}
        </p>
      </div>
    </section>
  );
};
