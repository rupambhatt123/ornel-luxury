import { Suspense } from "react";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData } from "@/types/website";
import { PageBannerSection } from "@/components/home/PageBannerSection";
import { ProductDetailSection } from "@/components/home/ProductDetailSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";

const websiteData = rawData as unknown as OrnelWebsiteData;
const products =
  websiteData.categories.FashionLuxury.sections.Products.variants
    .OrnelProducts1;

export const instant = false;

export function generateStaticParams() {
  const allItems = [
    ...(products.items ?? []),
    ...(products.catalogItems ?? []),
  ];
  return allItems.map((item) => ({
    slug: item.slug,
  }));
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductDetailSection slug={slug} />;
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-w-0 overflow-x-clip bg-[#fcfaf8] space-y-2 sm:space-y-4 lg:space-y-6">
      <div className="[&>section]:py-6 sm:[&>section]:py-9 lg:[&>section]:py-12">
        <PageBannerSection
          title="Products Detail"
          breadcrumbLabel="Products Detail"
        />
      </div>

      <div className="px-2 sm:px-4 lg:px-6 [&>section]:py-4 sm:[&>section]:py-7 lg:[&>section]:py-9">
        <Suspense fallback={<div className="min-h-[320px] w-full" />}>
          <ProductDetailContent params={params} />
        </Suspense>
      </div>

      <div className="px-2 pb-2 sm:px-4 sm:pb-4 lg:px-6 lg:pb-6 [&>section]:py-6 sm:[&>section]:py-9 lg:[&>section]:py-11">
        <CtaBannerSection />
      </div>
    </div>
  );
}
