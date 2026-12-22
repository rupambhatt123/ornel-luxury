import { PageBannerSection } from "@/components/home/PageBannerSection";
import { AwardsSection } from "@/components/home/AwardsSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";

export default function AwardsPage() {
  return (
    <>
      <PageBannerSection
        title="Awards & Recognition"
        breadcrumbLabel="Awards & Recognition"
      />
      <AwardsSection />
      <CtaBannerSection />
    </>
  );
}
