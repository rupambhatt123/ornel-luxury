import { PageBannerSection } from "@/components/home/PageBannerSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";

export default function TestimonialsPage() {
  return (
    <>
      <PageBannerSection
        title="Testimonials"
        breadcrumbLabel="Testimonials"
      />
      <TestimonialsSection />
      <CtaBannerSection />
    </>
  );
}
