import { PageBannerSection } from "@/components/home/PageBannerSection";
import { BrandsSection } from "@/components/home/BrandsSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";

export default function BrandsPage() {
  return (
    <>
      <PageBannerSection
        title="Brands"
        breadcrumbLabel="Brands"
      />
      <BrandsSection />
      <CtaBannerSection />
    </>
  );
}
