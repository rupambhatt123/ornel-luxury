import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { CollectionsSection } from "@/components/home/CollectionsSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { BrandsSection } from "@/components/home/BrandsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";
import { BlogsSection } from "@/components/home/BlogsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <CollectionsSection />
      <FeaturedProductsSection />
      <BrandsSection />
      <TestimonialsSection />
      <CtaBannerSection />
      <BlogsSection />
    </>
  );
}
