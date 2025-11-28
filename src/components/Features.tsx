import { Package, Sparkles, Heart, Clock } from "lucide-react";

const features = [
  {
    icon: Package,
    title: "Entrega Rápida",
    description: "El mismo día en tu ciudad",
  },
  {
    icon: Sparkles,
    title: "Flores Premium",
    description: "Siempre frescas y hermosas",
  },
  {
    icon: Heart,
    title: "Diseños Únicos",
    description: "Personalizados para ti",
  },
  {
    icon: Clock,
    title: "Disponible 24/7",
    description: "Ordena cuando quieras",
  },
];

export const Features = () => {
  return (
    <section className="py-16 bg-gradient-soft">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="text-center space-y-4 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary shadow-soft mx-auto transition-bloom hover:scale-110 hover:shadow-bloom">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="font-body text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
