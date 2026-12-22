import { PageBannerSection } from "@/components/home/PageBannerSection";
import { ContactSection } from "@/components/home/ContactSection";

export default function ContactPage() {
  return (
    <>
      <PageBannerSection
        title="Contact Us"
        breadcrumbLabel="Contact Us"
      />
      <ContactSection />
    </>
  );
}
