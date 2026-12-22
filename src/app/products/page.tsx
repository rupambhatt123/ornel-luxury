import { PageBannerSection } from "@/components/home/PageBannerSection";
import { ProductsCatalogSection } from "@/components/home/ProductsCatalogSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";

export default function ProductsPage() {
  return (
    <>
      <PageBannerSection
        title="Our Products"
        breadcrumbLabel="Our Products"
      />
      <ProductsCatalogSection />
      <CtaBannerSection />
    </>
  );
}
