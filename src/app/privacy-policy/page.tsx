import { PageBannerSection } from "@/components/home/PageBannerSection";
import { PrivacyPolicySection } from "@/components/home/PrivacyPolicySection";

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBannerSection
        title="Privacy Policy"
        breadcrumbLabel="Privacy Policy"
      />
      <PrivacyPolicySection />
    </>
  );
}
