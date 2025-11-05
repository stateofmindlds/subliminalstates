import { useTemplate } from "@/hooks/useTemplate";

export const Footer = () => {
  const template = useTemplate();
  const { footer } = template;

  return (
    <footer className="py-12 px-4 border-t border-border/50">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold bg-gradient-glow bg-clip-text text-transparent mb-2">
              {footer.brandName}
            </h3>
            <p className="text-muted-foreground text-sm">
              {footer.tagline}
            </p>
          </div>

          <div className="flex gap-8 text-sm text-muted-foreground">
            {footer.links.map((link, index) => (
              <a 
                key={index}
                href={link.url} 
                className="hover:text-primary-glow transition-colors"
              >
                {link.text}
              </a>
            ))}
          </div>
        </div>

        <div className="text-center mt-8 text-sm text-muted-foreground">
          {footer.copyright}
        </div>
      </div>
    </footer>
  );
};
