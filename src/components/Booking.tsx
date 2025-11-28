import { Button } from "@/components/ui/button";
import { Calendar, Clock, Gift, Phone } from "lucide-react";
import { useState } from "react";

export const Booking = () => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const handleBooking = () => {
    const message = `Hola, me gustaría hacer una reserva${selectedDate ? ` para el ${selectedDate}` : ''}${selectedTime ? ` a las ${selectedTime}` : ''}`;
    window.open(`https://wa.me/573122644682?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="booking" className="py-20 bg-gradient-to-b from-background to-secondary/30 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <div className="inline-block mb-4">
              <div className="flex items-center gap-2 text-primary">
                <Gift className="w-6 h-6" />
                <span className="font-display text-sm uppercase tracking-wider">Reserva Tu Momento</span>
              </div>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-4">
              Planifica tu Entrega
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Agenda tu pedido con anticipación y asegura que tus flores lleguen en el momento perfecto
            </p>
          </div>

          {/* Booking Card */}
          <div className="bg-card/50 backdrop-blur-sm rounded-3xl p-8 shadow-bloom border border-border/50">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Date Selection */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
                  <Calendar className="w-4 h-4 text-primary" />
                  Fecha de Entrega
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-elegant outline-none"
                />
              </div>

              {/* Time Selection */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
                  <Clock className="w-4 h-4 text-primary" />
                  Hora de Entrega
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-elegant outline-none appearance-none cursor-pointer"
                >
                  <option value="">Selecciona una hora</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="15:00">03:00 PM</option>
                  <option value="16:00">04:00 PM</option>
                  <option value="17:00">05:00 PM</option>
                  <option value="18:00">06:00 PM</option>
                </select>
              </div>
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-secondary/30">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-1">Entrega Garantizada</h4>
                  <p className="text-xs text-foreground/60">En la fecha que elijas</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-secondary/30">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <Gift className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-1">Empaque Premium</h4>
                  <p className="text-xs text-foreground/60">Sin costo adicional</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-secondary/30">
                <div className="w-10 h-10 rounded-full bg-botanical/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-botanical" />
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-1">Confirmación</h4>
                  <p className="text-xs text-foreground/60">Vía WhatsApp</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <Button
              onClick={handleBooking}
              size="lg"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-full shadow-float transition-bloom hover:scale-105"
            >
              Reservar Ahora por WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
