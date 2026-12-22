import { PageBannerSection } from "@/components/home/PageBannerSection";
import { FaqPageSection } from "@/components/home/FaqPageSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";

export default function FaqPage() {
  return (
    <>
      <PageBannerSection title="FAQs" breadcrumbLabel="FAQs" />
      <FaqPageSection />
      <CtaBannerSection />
    </>
  );
}
