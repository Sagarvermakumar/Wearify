import { HeroSection } from "@/components/HeroSection";
import { CategorySection } from "@/components/CategorySection";
import {
  PopularProductsSection,
  NewArrivalsSection,
  CollectionsSection,
} from "@/components/ProductSections";
import {
  SpecialOffersSection,
  TestimonialsSection,
  WhyShopWithUsSection,
} from "@/components/MarketingSections";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <CategorySection />
      <PopularProductsSection />
      <NewArrivalsSection />
      <CollectionsSection />
      <SpecialOffersSection />
      <TestimonialsSection />
      <WhyShopWithUsSection />
    </main>
  );
}
