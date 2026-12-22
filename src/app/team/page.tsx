import { PageBannerSection } from "@/components/home/PageBannerSection";
import { TeamSection } from "@/components/home/TeamSection";
import { CtaBannerSection } from "@/components/home/CtaBannerSection";

export default function TeamPage() {
  return (
    <>
      <PageBannerSection title="Our Team" breadcrumbLabel="Our Team" />
      <TeamSection />
      <CtaBannerSection />
    </>
  );
}
