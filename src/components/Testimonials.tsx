import { useState, useEffect } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "María González",
    comment: "Los arreglos más hermosos que he visto. Mi mamá lloró de emoción al recibirlos.",
    rating: 5,
    occasion: "Día de la Madre",
  },
  {
    name: "Carlos Ramírez",
    comment: "Entrega puntual y flores frescas. Perfectas para sorprender a mi esposa.",
    rating: 5,
    occasion: "Aniversario",
  },
  {
    name: "Ana Sofía Ruiz",
    comment: "El diseño personalizado superó todas mis expectativas. Trabajo impecable.",
    rating: 5,
    occasion: "Boda",
  },
  {
    name: "Javier Moreno",
    comment: "Calidad premium a precio justo. Definitivamente volveré a ordenar.",
    rating: 5,
    occasion: "Cumpleaños",
  },
];

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Historias de Clientes Felices
          </h2>
          <p className="font-body text-lg text-muted-foreground text-balance">
            Miles de personas han confiado en nosotros para sus momentos especiales.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative min-h-[300px]">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-700 ${
                  index === currentIndex
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-95 pointer-events-none"
                }`}
              >
                <div className="glass-effect rounded-3xl p-8 sm:p-12 shadow-bloom border-2 border-primary/10">
                  {/* Stars */}
                  <div className="flex justify-center gap-2 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-6 h-6 fill-accent text-accent animate-bloom"
                        style={{ animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="font-body text-xl sm:text-2xl text-foreground text-center mb-8 leading-relaxed italic">
                    "{testimonial.comment}"
                  </p>

                  {/* Author */}
                  <div className="text-center space-y-2">
                    <p className="font-display text-xl font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="font-body text-sm text-muted-foreground">
                      {testimonial.occasion}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "w-12 bg-primary"
                    : "w-2 bg-border hover:bg-primary/50"
                }`}
                aria-label={`Ver testimonio ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
