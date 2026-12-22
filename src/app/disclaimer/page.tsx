import { PageBannerSection } from "@/components/home/PageBannerSection";
import { DisclaimerSection } from "@/components/home/DisclaimerSection";

export default function DisclaimerPage() {
  return (
    <>
      <PageBannerSection
        title="Disclaimer"
        breadcrumbLabel="Disclaimer"
      />
      <DisclaimerSection />
    </>
  );
}
