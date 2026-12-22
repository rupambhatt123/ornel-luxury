import { PageBannerSection } from "@/components/home/PageBannerSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";

export default function WhyChooseUsPage() {
  return (
    <>
      <PageBannerSection
        title="Why Choose Us"
        breadcrumbLabel="Why Choose Us"
      />
      <WhyChooseUsSection />
      <CtaBannerSection />
    </>
  );
}
