import Hero from "@/components/Hero";
import TrustBanner from "@/components/TrustBanner";
import InventoryGrid from "@/components/InventoryGrid";
import FinanceSpotlight from "@/components/FinanceSpotlight";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBanner />
      <InventoryGrid />
      <FinanceSpotlight />
      <TestimonialsCarousel />
    </>
  );
}
