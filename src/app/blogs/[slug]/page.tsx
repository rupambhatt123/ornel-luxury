import { PageBannerSection } from "@/components/home/PageBannerSection";
import { BlogDetailSection } from "@/components/home/BlogDetailSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";

export default function BlogDetailPage() {
  return (
    <>
      <PageBannerSection
        title="Blogs Detail"
        breadcrumbLabel="Blogs Detail"
      />
      <BlogDetailSection />
      <CtaBannerSection />
    </>
  );
}
