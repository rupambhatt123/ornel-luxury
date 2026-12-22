import Link from "next/link";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData } from "@/types/website";
import { PageBannerSection } from "@/components/home/PageBannerSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";

const websiteData = rawData as unknown as OrnelWebsiteData;
const colData =
  websiteData.categories.FashionLuxury.sections.Collections.variants
    .OrnelCollections1;

export const instant = false;

export function generateStaticParams() {
  const allItems = [...colData.items, ...(colData.detailItems ?? [])];
  return allItems.map((item) => ({
    slug: item.slug,
  }));
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allItems = [...colData.items, ...(colData.detailItems ?? [])];
  const current = allItems.find((item) => item.slug === slug) ?? allItems[0];

  return (
    <>
      <PageBannerSection title={current.title} breadcrumbLabel={current.title} />

      <section className="bg-[#faf7f5] py-6 sm:py-10 lg:py-12">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-5 px-4 sm:gap-8 sm:px-6 lg:grid-cols-12 lg:gap-10">
          <div className="overflow-hidden bg-[#efe8e0] lg:col-span-5">
            <img
              src={current.image}
              alt={current.title}
              className="aspect-[4/3.6] max-h-[360px] w-full object-cover object-top sm:max-h-[440px]"
            />
          </div>

          <div className="lg:col-span-7">
            <p className="font-[family-name:var(--font-sans-accent)] text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8b6b47] sm:text-xs sm:tracking-[0.32em]">
              {colData.badge}
            </p>
            <h1 className="mt-1.5 font-[family-name:var(--font-serif)] text-2xl font-bold leading-tight text-[#111216] sm:mt-2 sm:text-4xl">
              {current.title}
            </h1>
            <p className="mt-2.5 font-[family-name:var(--font-sans-accent)] text-sm leading-relaxed text-neutral-700 sm:mt-3 sm:text-[15px]">
              {colData.subtitle}
            </p>
            <p className="mt-2 font-[family-name:var(--font-sans-accent)] text-xs leading-relaxed text-neutral-600 sm:text-sm">
              {"description" in current && current.description
                ? String(current.description)
                : "Thoughtfully crafted pieces designed for effortless elegance, lasting wearability, and timeless appeal across occasions."}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:flex sm:flex-wrap sm:gap-3">
              <Link
                href="/enquire"
                className="bg-[#111216] px-4 py-2.5 text-center font-[family-name:var(--font-sans-accent)] text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-neutral-800 sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.2em]"
              >
                Enquire Now
              </Link>
              <Link
                href="/collections"
                className="border border-[#111216] px-4 py-2.5 text-center font-[family-name:var(--font-sans-accent)] text-[11px] font-medium uppercase tracking-[0.16em] text-[#111216] transition-colors hover:bg-[#111216] hover:text-white sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.2em]"
              >
                Back to Collections
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBannerSection />
    </>
  );
}
