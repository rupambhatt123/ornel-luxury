import { PageBannerSection } from "@/components/home/PageBannerSection";
import { EnquireSection } from "@/components/home/EnquireSection";

export default function EnquirePage() {
  return (
    <>
      <PageBannerSection
        title="Enquire Now"
        breadcrumbLabel="Enquire Now"
      />
      <EnquireSection />
    </>
  );
}
