import { PageBannerSection } from "@/components/home/PageBannerSection";
import { CollectionsPageSection } from "@/components/home/CollectionsPageSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";

export default function CollectionsPage() {
  return (
    <>
      <PageBannerSection
        title="Our Collections"
        breadcrumbLabel="Our Collections"
      />
      <CollectionsPageSection showViewAll={false} />
      <CtaBannerSection />
    </>
  );
}
