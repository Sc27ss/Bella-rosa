import { useState } from "react";
import { Button } from "@/components/ui/button";
import bouquetRomantic from "@/assets/bouquet-romantic.jpg";
import bouquetModern from "@/assets/bouquet-modern.jpg";
import bouquetWedding from "@/assets/bouquet-wedding.jpg";

const products = [
  {
    id: 1,
    name: "Romance Eterno",
    price: "$89.900",
    image: bouquetRomantic,
    category: "Romántico",
    description: "Rosas premium en tonos rosados",
  },
  {
    id: 2,
    name: "Elegancia Moderna",
    price: "$125.900",
    image: bouquetModern,
    category: "Premium",
    description: "Mix de flores de temporada",
  },
  {
    id: 3,
    name: "Sueño Nupcial",
    price: "$189.900",
    image: bouquetWedding,
    category: "Bodas",
    description: "Bouquet para momentos especiales",
  },
  {
    id: 4,
    name: "Jardín Secreto",
    price: "$95.900",
    image: bouquetModern,
    category: "Silvestre",
    description: "Flores campestres elegantes",
  },
  {
    id: 5,
    name: "Pasión Roja",
    price: "$79.900",
    image: bouquetRomantic,
    category: "Clásico",
    description: "Rosas rojas tradicionales",
  },
  {
    id: 6,
    name: "Aurora Dorada",
    price: "$145.900",
    image: bouquetWedding,
    category: "Lujo",
    description: "Arreglo de alta gama",
  },
];

export const Catalog = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const openWhatsApp = (productName: string) => {
    const message = encodeURIComponent(
      `Hola! Me interesa el arreglo "${productName}". ¿Podrían darme más información?`
    );
    window.open(`https://wa.me/573122644682?text=${message}`, "_blank");
  };

  return (
    <section id="catalog" className="py-20 bg-gradient-bloom">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Nuestros Arreglos Premium
          </h2>
          <p className="font-body text-lg text-muted-foreground text-balance">
            Cada arreglo es una obra de arte única, creada con las flores más
            frescas y hermosas.
          </p>
        </div>

        {/* Products Grid - Asymmetric Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-auto">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`group animate-fade-in-up ${
                index === 1 || index === 4 ? "lg:row-span-1 lg:col-span-1" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative overflow-hidden rounded-3xl shadow-soft transition-bloom hover:shadow-bloom hover:-translate-y-2 bg-card h-full">
                {/* Product Image */}
                <div className="aspect-[3/4] overflow-hidden relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-elegant group-hover:scale-110"
                  />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 glass-effect px-4 py-2 rounded-full">
                    <span className="font-body text-sm font-medium text-foreground">
                      {product.category}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  {hoveredId === product.id && (
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent flex items-end justify-center p-6 animate-bloom">
                      <Button
                        onClick={() => openWhatsApp(product.name)}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8"
                      >
                        Comprar Ahora
                      </Button>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-6 space-y-2">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl font-semibold text-foreground">
                      {product.name}
                    </h3>
                    <span className="font-display text-2xl font-bold text-primary whitespace-nowrap">
                      {product.price}
                    </span>
                  </div>
                  <p className="font-body text-muted-foreground">
                    {product.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <Button
            size="lg"
            variant="outline"
            onClick={() => openWhatsApp("Ver catálogo completo")}
            className="border-2 border-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-lg rounded-full transition-elegant"
          >
            Ver Catálogo Completo
          </Button>
        </div>
      </div>
    </section>
  );
};
