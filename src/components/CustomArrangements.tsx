import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Palette, Ruler, Sparkles, Flower2 } from "lucide-react";

const colors = [
  { name: "Rosa", value: "hsl(340 65% 60%)", label: "Romántico" },
  { name: "Rojo", value: "hsl(0 70% 50%)", label: "Apasionado" },
  { name: "Blanco", value: "hsl(0 0% 95%)", label: "Puro" },
  { name: "Amarillo", value: "hsl(45 100% 60%)", label: "Alegre" },
  { name: "Púrpura", value: "hsl(280 60% 60%)", label: "Elegante" },
  { name: "Mixto", value: "linear-gradient(135deg, hsl(340 65% 60%), hsl(45 100% 60%))", label: "Variado" },
];

const sizes = [
  { name: "Pequeño", price: "$65.900", icon: "🌸" },
  { name: "Mediano", price: "$95.900", icon: "🌺" },
  { name: "Grande", price: "$145.900", icon: "💐" },
];

const styles = [
  { name: "Clásico", description: "Elegancia atemporal" },
  { name: "Moderno", description: "Diseño contemporáneo" },
  { name: "Silvestre", description: "Natural y orgánico" },
  { name: "Romántico", description: "Suave y delicado" },
];

export const CustomArrangements = () => {
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedSize, setSelectedSize] = useState(sizes[1]);
  const [selectedStyle, setSelectedStyle] = useState(styles[0]);

  const openWhatsAppCustom = () => {
    const message = encodeURIComponent(
      `Hola! Quiero un arreglo personalizado:\n` +
      `Color: ${selectedColor.name}\n` +
      `Tamaño: ${selectedSize.name} (${selectedSize.price})\n` +
      `Estilo: ${selectedStyle.name}\n\n` +
      `¿Podrían ayudarme con este diseño?`
    );
    window.open(`https://wa.me/573122644682?text=${message}`, "_blank");
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Crea Tu Arreglo Perfecto
          </h2>
          <p className="font-body text-lg text-muted-foreground text-balance">
            Personaliza cada detalle para crear un arreglo único que exprese
            exactamente lo que sientes.
          </p>
        </div>

        {/* Configurator */}
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Preview */}
            <div className="order-2 lg:order-1">
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-bloom animate-fade-in-up">
                <div
                  className="absolute inset-0 transition-elegant"
                  style={{
                    background: selectedColor.value,
                    opacity: 0.15,
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-6 p-8">
                    <div className="text-8xl animate-bloom">
                      {selectedSize.icon}
                    </div>
                    <div className="space-y-2">
                      <p className="font-display text-3xl font-bold text-foreground">
                        {selectedStyle.name}
                      </p>
                      <p className="font-body text-lg text-muted-foreground">
                        {selectedColor.label} • {selectedSize.name}
                      </p>
                      <p className="font-display text-4xl font-bold text-primary">
                        {selectedSize.price}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Options */}
            <div className="space-y-8 order-1 lg:order-2">
              {/* Color Selection */}
              <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="flex items-center gap-3">
                  <Palette className="w-6 h-6 text-primary" />
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    Elige el Color
                  </h3>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`p-4 rounded-2xl border-2 transition-elegant hover:scale-105 ${
                        selectedColor.name === color.name
                          ? "border-primary shadow-soft"
                          : "border-border"
                      }`}
                    >
                      <div
                        className="w-full h-12 rounded-xl mb-2"
                        style={{ background: color.value }}
                      />
                      <p className="font-body text-sm font-medium text-foreground">
                        {color.name}
                      </p>
                      <p className="font-body text-xs text-muted-foreground">
                        {color.label}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center gap-3">
                  <Ruler className="w-6 h-6 text-primary" />
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    Tamaño
                  </h3>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size.name}
                      onClick={() => setSelectedSize(size)}
                      className={`p-4 rounded-2xl border-2 transition-elegant hover:scale-105 ${
                        selectedSize.name === size.name
                          ? "border-primary shadow-soft"
                          : "border-border"
                      }`}
                    >
                      <div className="text-3xl mb-2">{size.icon}</div>
                      <p className="font-body text-sm font-medium text-foreground">
                        {size.name}
                      </p>
                      <p className="font-body text-sm text-primary font-semibold">
                        {size.price}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Style Selection */}
              <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-primary" />
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    Estilo
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {styles.map((style) => (
                    <button
                      key={style.name}
                      onClick={() => setSelectedStyle(style)}
                      className={`p-4 rounded-2xl border-2 transition-elegant hover:scale-105 text-left ${
                        selectedStyle.name === style.name
                          ? "border-primary shadow-soft"
                          : "border-border"
                      }`}
                    >
                      <p className="font-body text-sm font-medium text-foreground mb-1">
                        {style.name}
                      </p>
                      <p className="font-body text-xs text-muted-foreground">
                        {style.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <Button
                size="lg"
                onClick={openWhatsAppCustom}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-full shadow-float transition-bloom hover:scale-105 animate-fade-in-up"
                style={{ animationDelay: '0.4s' }}
              >
                <Flower2 className="w-5 h-5 mr-2" />
                Solicitar Este Diseño
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
