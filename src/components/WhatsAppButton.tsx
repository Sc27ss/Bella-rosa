import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const WhatsAppButton = () => {
  const openWhatsApp = () => {
    window.open('https://wa.me/573122644682?text=Hola,%20me%20gustaría%20información%20sobre%20sus%20flores', '_blank', 'noopener,noreferrer');
  };

  return (
    <Button
      onClick={openWhatsApp}
      size="lg"
      className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-float hover:shadow-bloom transition-bloom hover:scale-110 p-0 animate-bloom"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
    </Button>
  );
};
