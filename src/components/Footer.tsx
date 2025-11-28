import { Instagram, Facebook, MessageCircle } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-bold">
              Floristería Bella Rosa
            </h3>
            <p className="font-body text-background/70 text-sm">
              Creando momentos inolvidables con flores frescas y diseños únicos desde el corazón.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Enlaces Rápidos</h4>
            <ul className="space-y-2 font-body text-sm text-background/70">
              <li>
                <a href="#catalog" className="hover:text-background transition-elegant">
                  Catálogo
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-elegant">
                  Ocasiones Especiales
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-elegant">
                  Envíos y Entregas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-elegant">
                  Preguntas Frecuentes
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Contacto</h4>
            <ul className="space-y-2 font-body text-sm text-background/70">
              <li>
                <a
                  href="https://wa.me/573122644682"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-background transition-elegant"
                >
                  +57 312 2644682
                </a>
              </li>
              <li>
                <a
                  href="mailto:contacto@bellarosa.com"
                  className="hover:text-background transition-elegant"
                >
                  contacto@bellarosa.com
                </a>
              </li>
              <li className="pt-2">Horario de Atención:</li>
              <li>Lunes a Sábado: 8am - 8pm</li>
              <li>Domingos: 9am - 5pm</li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Síguenos</h4>
            <p className="font-body text-sm text-background/70">
              Inspírate con nuestros diseños florales
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-elegant"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-elegant"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/573122644682"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-elegant"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/10 pt-8 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-background/70 font-body">
            <p>© 2025 Bella Rosa. Todos los derechos reservados.</p>
            <p>
              Página diseñada por{" "}
              <a
                href="#"
                className="text-background hover:text-background/80 transition-elegant font-semibold"
              >
                Clicka Studio
              </a>{" "}
              – {currentYear}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
