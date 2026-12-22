import { Suspense } from "react";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData } from "@/types/website";
import { PageBannerSection } from "@/components/home/PageBannerSection";
import { TeamDetailSection } from "@/components/home/TeamDetailSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";

const websiteData = rawData as unknown as OrnelWebsiteData;
const team =
  websiteData.categories.FashionLuxury.sections.Team.variants.OrnelTeam1;

export const instant = false;

export function generateStaticParams() {
  return (team.items ?? []).map((item) => ({
    slug: item.slug,
  }));
}

async function TeamDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <TeamDetailSection slug={slug} />;
}

export default function TeamDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <PageBannerSection title="Team Detail" breadcrumbLabel="Team Detail" />
      <Suspense fallback={<div className="min-h-[320px] w-full" />}>
        <TeamDetailContent params={params} />
      </Suspense>
      <CtaBannerSection />
    </>
  );
}
