import { useTemplate } from "@/hooks/useTemplate";
import testimonial1 from "@/assets/testimonial-1.jpeg";
import testimonial2 from "@/assets/testimonial-2.jpeg";
import testimonial3 from "@/assets/testimonial-3.jpeg";
import testimonial4 from "@/assets/testimonial-4.jpeg";
import testimonial5 from "@/assets/testimonial-5.jpeg";

const testimonialImages = [testimonial1, testimonial2, testimonial3, testimonial4, testimonial5];

export const TestimonialsSection = () => {
  const template = useTemplate();
  const { testimonials } = template;

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          {testimonials.headline}
        </h2>
        <p className="text-center text-muted-foreground mb-16 text-lg">
          {testimonials.subheadline}
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonialImages.map((image, index) => (
            <div 
              key={index}
              className="rounded-2xl overflow-hidden shadow-card border border-primary/20 hover:border-primary-glow/60 transition-all duration-300 hover:shadow-glow"
            >
              <img 
                src={image} 
                alt={`Depoimento real ${index + 1}`}
                className="w-full h-auto object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
