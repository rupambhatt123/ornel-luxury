import { PageBannerSection } from "@/components/home/PageBannerSection";
import { AboutSection } from "@/components/home/AboutSection";
import { BrandsSection } from "@/components/home/BrandsSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";

export default function AboutPage() {
  return (
    <>
      <PageBannerSection />
<AboutSection showCta={false} />
      <BrandsSection />
      <CtaBannerSection />
      <TestimonialsSection />
    </>
  );
}
