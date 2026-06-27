import PageHeader from "@/components/PageHeader";
import ServicesSection from "@/components/ServicesSection";

export const metadata = {
  title: "Services | Vastu Astrologers",
};

export default function ServicePage() {
  return (
    <>
      <PageHeader title="Service" />
      <ServicesSection />
    </>
  );
}
