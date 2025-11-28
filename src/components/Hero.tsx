import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-roses.jpg";
import { useEffect, useState } from "react";

export const Hero = () => {
  const [petals, setPetals] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    const newPetals = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 4,
    }));
    setPetals(newPetals);
  }, []);

  const scrollToProducts = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/573122644682', '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Hero Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
          filter: 'brightness(0.85)',
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      
      {/* Floating Petals */}
      <div className="absolute inset-0 pointer-events-none">
        {petals.map((petal) => (
          <div
            key={petal.id}
            className="absolute w-4 h-4 bg-primary/20 rounded-full blur-sm animate-float"
            style={{
              left: `${petal.left}%`,
              top: '-5%',
              animationDelay: `${petal.delay}s`,
              animationDuration: `${petal.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
          {/* Brand Name with Watercolor Effect */}
          <div className="space-y-2">
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-foreground mb-4">
              Floristería
              <span className="block text-primary">
                Bella Rosa
              </span>
            </h1>
          </div>

          {/* Elegant Tagline */}
          <p className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground/90 italic font-light text-balance">
            La belleza florece en cada entrega
          </p>

          {/* Description */}
          <p className="font-body text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto text-balance">
            Arreglos florales únicos y personalizados que expresan emociones.
            Creamos momentos inolvidables con cada pétalo.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Button 
              size="lg"
              onClick={scrollToProducts}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-full shadow-float transition-bloom hover:scale-105"
            >
              Comprar Flores
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={openWhatsApp}
              className="border-2 border-foreground/20 hover:border-primary hover:bg-secondary/50 px-8 py-6 text-lg rounded-full transition-elegant"
            >
              Diseño Personalizado
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="pt-12 flex flex-wrap justify-center gap-8 text-sm text-foreground/60">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-botanical" />
              <span>Flores Frescas Diarias</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>Entrega el Mismo Día</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <span>Diseños Únicos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
};
