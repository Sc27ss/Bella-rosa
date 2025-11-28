import { Button } from "@/components/ui/button";
import { Clock, MapPin, Phone, CheckCircle } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "Entrega el Mismo Día",
    description: "Ordena antes de las 2pm",
  },
  {
    icon: MapPin,
    title: "Cobertura Total",
    description: "Enviamos a toda la ciudad",
  },
  {
    icon: CheckCircle,
    title: "Garantía de Frescura",
    description: "Flores 100% frescas",
  },
  {
    icon: Phone,
    title: "Soporte 24/7",
    description: "Siempre disponibles",
  },
];

export const Delivery = () => {
  const openWhatsApp = () => {
    window.open('https://wa.me/573122644682', '_blank');
  };

  return (
    <section className="py-20 gradient-bloom relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Main CTA Card */}
          <div className="glass-effect rounded-3xl p-8 sm:p-12 lg:p-16 shadow-bloom mb-16 text-center animate-fade-in-up">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Recibe Tus Flores Hoy Mismo
            </h2>
            <p className="font-body text-lg sm:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-balance">
              Hacemos realidad tus sorpresas con entregas rápidas y seguras.
              Cada pedido es tratado con el máximo cuidado.
            </p>
            <Button
              size="lg"
              onClick={openWhatsApp}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-7 text-xl rounded-full shadow-float transition-bloom hover:scale-105 animate-bloom"
            >
              <Phone className="w-6 h-6 mr-3" />
              Ordenar por WhatsApp
            </Button>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="text-center space-y-4 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary shadow-soft mx-auto transition-bloom hover:scale-110 hover:shadow-bloom">
                    <Icon className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="font-body text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Contact Info */}
          <div className="mt-16 text-center space-y-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <p className="font-body text-lg text-muted-foreground">
              ¿Tienes alguna pregunta? Estamos aquí para ayudarte
            </p>
            <a
              href="https://wa.me/573122644682"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body text-xl text-primary hover:text-primary/80 transition-elegant"
            >
              <Phone className="w-5 h-5" />
              <span className="font-semibold">+57 312 2644682</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
