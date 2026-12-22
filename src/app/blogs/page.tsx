import { PageBannerSection } from "@/components/home/PageBannerSection";
import { BlogsPageSection } from "@/components/home/BlogPageSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";

export default function BlogsPage() {
  return (
    <>
      <PageBannerSection title="Blogs" breadcrumbLabel="Blogs" />
      <BlogsPageSection />
      <CtaBannerSection />
    </>
  );
}
