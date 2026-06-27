import PageHeader from "@/components/PageHeader";
import PricingSection from "@/components/PricingSection";
import ConsultancySection from "@/components/ConsultancySection";

export const metadata = {
  title: "Pricing | Vastu Astrologers",
};

export default function PricePage() {
  return (
    <>
      <PageHeader title="Price" />
      <PricingSection />
      <ConsultancySection />
    </>
  );
}
