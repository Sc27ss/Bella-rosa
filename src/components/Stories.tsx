import story1 from "@/assets/story-1.jpg";
import story2 from "@/assets/story-2.jpg";

const stories = [
  {
    image: story1,
    title: "Momentos que Florecen",
    text: "Cada pétalo guarda una promesa, cada aroma despierta un recuerdo. Las flores no solo decoran espacios, transforman emociones en arte viviente.",
    position: "left",
  },
  {
    image: story2,
    title: "El Arte de Regalar",
    text: "En la sutileza de un ramo elegante reside el poder de comunicar sin palabras. Un gesto floral es un poema silencioso que habla directo al corazón.",
    position: "right",
  },
];

export const Stories = () => {
  return (
    <section className="py-20 bg-gradient-soft">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Flores que Cuentan Historias
          </h2>
          <p className="font-body text-lg text-muted-foreground text-balance">
            Más allá de la belleza visual, cada arreglo narra una historia única
            de emociones y momentos especiales.
          </p>
        </div>

        {/* Stories */}
        <div className="space-y-20">
          {stories.map((story, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center animate-fade-in-up ${
                story.position === "right" ? "lg:flex-row-reverse" : ""
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Image */}
              <div
                className={`relative ${
                  story.position === "right" ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-float group">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover transition-elegant group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
                </div>
                {/* Decorative Element */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-3xl -z-10" />
              </div>

              {/* Content */}
              <div
                className={`space-y-6 ${
                  story.position === "right" ? "lg:order-1" : ""
                }`}
              >
                <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                  {story.title}
                </h3>
                <p className="font-body text-lg text-muted-foreground leading-relaxed text-balance">
                  {story.text}
                </p>
                <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
