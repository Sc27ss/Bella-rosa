import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { FlowerLanguage } from "@/components/FlowerLanguage";
import { Catalog } from "@/components/Catalog";
import { Booking } from "@/components/Booking";
import { SpecialOccasions } from "@/components/SpecialOccasions";
import { Stories } from "@/components/Stories";
import { Testimonials } from "@/components/Testimonials";
import { Delivery } from "@/components/Delivery";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Features />
      <FlowerLanguage />
      <Catalog />
      <Booking />
      <SpecialOccasions />
      <Stories />
      <Testimonials />
      <Delivery />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
