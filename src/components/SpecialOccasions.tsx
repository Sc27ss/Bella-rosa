import { Button } from "@/components/ui/button";
import { Heart, Sparkles, Gift, Crown, Baby, GraduationCap } from "lucide-react";

const occasions = [
  {
    icon: Heart,
    title: "Aniversarios",
    description: "Celebra el amor con arreglos románticos que expresan tus sentimientos más profundos",
    gradient: "from-primary/20 to-accent/20",
    iconColor: "text-primary"
  },
  {
    icon: Crown,
    title: "Bodas",
    description: "Flores elegantes para el día más importante. Bouquets, centros de mesa y decoración completa",
    gradient: "from-accent/20 to-gold/20",
    iconColor: "text-accent"
  },
  {
    icon: Gift,
    title: "Cumpleaños",
    description: "Sorprende con arreglos vibrantes y alegres que iluminen cualquier celebración",
    gradient: "from-botanical/20 to-primary/20",
    iconColor: "text-botanical"
  },
  {
    icon: Baby,
    title: "Baby Shower",
    description: "Delicados arreglos en tonos pasteles perfectos para celebrar la llegada de un nuevo bebé",
    gradient: "from-rose-petal/20 to-accent/20",
    iconColor: "text-rose-petal"
  },
  {
    icon: Sparkles,
    title: "Graduaciones",
    description: "Celebra el éxito con arreglos florales que representan nuevos comienzos y logros",
    gradient: "from-gold/20 to-primary/20",
    iconColor: "text-gold"
  },
  {
    icon: Heart,
    title: "Día de la Madre",
    description: "Expresa tu amor y gratitud con flores especialmente diseñadas para mamá",
    gradient: "from-primary/20 to-botanical/20",
    iconColor: "text-primary"
  }
];

export const SpecialOccasions = () => {
  const openWhatsApp = (occasion: string) => {
    const message = `Hola, me gustaría información sobre flores para ${occasion}`;
    window.open(`https://wa.me/573122644682?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="occasions" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 text-primary">
              <Sparkles className="w-6 h-6" />
              <span className="font-display text-sm uppercase tracking-wider">Momentos Especiales</span>
            </div>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-4">
            Ocasiones Especiales
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Cada momento merece flores perfectas. Diseñamos arreglos únicos para cada celebración importante en tu vida
          </p>
        </div>

        {/* Occasions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {occasions.map((occasion, index) => (
            <div
              key={index}
              className="group relative bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-bloom hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${occasion.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-secondary/50 group-hover:bg-background/80 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                    <occasion.icon className={`w-7 h-7 ${occasion.iconColor}`} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-display text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {occasion.title}
                </h3>
                <p className="text-foreground/70 mb-6 text-sm leading-relaxed">
                  {occasion.description}
                </p>

                {/* CTA Button */}
                <Button
                  onClick={() => openWhatsApp(occasion.title)}
                  variant="outline"
                  className="w-full border-border/50 hover:border-primary hover:bg-primary/10 transition-elegant group-hover:shadow-soft"
                >
                  Ver Opciones
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-foreground/60 mb-4">¿Tienes una ocasión especial en mente?</p>
          <Button
            onClick={() => openWhatsApp("una ocasión especial")}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-full shadow-float transition-bloom hover:scale-105"
          >
            Contáctanos por WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};
