import { PageBannerSection } from "@/components/home/PageBannerSection";
import { GalleryPageSection } from "@/components/home/GalleryPageSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";

export default function GalleryPage() {
  return (
    <>
      <PageBannerSection
        title="Our Gallery"
        breadcrumbLabel="Our Gallery"
      />
      <GalleryPageSection />
      <CtaBannerSection />
    </>
  );
}
