import { PageBannerSection } from "@/components/home/PageBannerSection";
import { TermsAndConditionsSection } from "@/components/home/TermsAndConditionsSection";

export default function TermsPage() {
  return (
    <>
      <PageBannerSection
        title="Terms and Conditions"
        breadcrumbLabel="Terms and Conditions"
      />
      <TermsAndConditionsSection />
    </>
  );
}
