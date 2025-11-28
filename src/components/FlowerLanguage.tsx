import { useState } from "react";
import peonyImage from "@/assets/flower-peony.jpg";
import roseImage from "@/assets/flower-rose.jpg";
import lilyImage from "@/assets/flower-lily.jpg";
import sunflowerImage from "@/assets/flower-sunflower.jpg";

const flowers = [
  {
    name: "Peonía",
    meaning: "Romance y Prosperidad",
    description: "Símbolo de buena fortuna y amor verdadero",
    color: "Rosa",
    image: peonyImage,
  },
  {
    name: "Rosa",
    meaning: "Amor Apasionado",
    description: "El lenguaje universal del amor profundo",
    color: "Rojo",
    image: roseImage,
  },
  {
    name: "Lirio",
    meaning: "Pureza y Elegancia",
    description: "Gracia refinada y belleza sofisticada",
    color: "Blanco",
    image: lilyImage,
  },
  {
    name: "Girasol",
    meaning: "Alegría y Lealtad",
    description: "Admiración y felicidad brillante",
    color: "Amarillo",
    image: sunflowerImage,
  },
];

export const FlowerLanguage = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            El Lenguaje de las Flores
          </h2>
          <p className="font-body text-lg text-muted-foreground text-balance">
            Cada flor cuenta una historia única. Descubre el significado oculto
            detrás de cada pétalo y elige el mensaje perfecto.
          </p>
        </div>

        {/* Flowers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {flowers.map((flower, index) => (
            <div
              key={index}
              className="group relative animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="relative overflow-hidden rounded-3xl shadow-soft transition-bloom hover:shadow-bloom hover:-translate-y-2 bg-card">
                {/* Flower Image */}
                <div className="aspect-square overflow-hidden">
                  <img
                    src={flower.image}
                    alt={flower.name}
                    className="w-full h-full object-cover transition-elegant group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl font-semibold text-foreground">
                      {flower.name}
                    </h3>
                    <div
                      className={`w-4 h-4 rounded-full ${
                        hoveredIndex === index ? "animate-bloom" : ""
                      }`}
                      style={{
                        backgroundColor:
                          flower.color === "Rosa"
                            ? "hsl(340 65% 60%)"
                            : flower.color === "Rojo"
                            ? "hsl(0 70% 50%)"
                            : flower.color === "Blanco"
                            ? "hsl(0 0% 95%)"
                            : "hsl(45 100% 50%)",
                        border:
                          flower.color === "Blanco"
                            ? "1px solid hsl(0 0% 80%)"
                            : "none",
                      }}
                    />
                  </div>

                  <p className="font-display text-lg text-primary italic">
                    {flower.meaning}
                  </p>

                  <p className="font-body text-sm text-muted-foreground">
                    {flower.description}
                  </p>

                  <div className="pt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-medium">Color:</span>
                    <span>{flower.color}</span>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                {hoveredIndex === index && (
                  <div className="absolute inset-0 pointer-events-none rounded-3xl border-2 border-primary/30 animate-bloom" />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="font-body text-lg text-muted-foreground mb-6">
            ¿Quieres saber más sobre el significado de las flores?
          </p>
          <button className="font-body text-primary hover:text-primary/80 underline underline-offset-4 transition-elegant">
            Explorar toda la guía floral
          </button>
        </div>
      </div>
    </section>
  );
};
