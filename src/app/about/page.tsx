import PageHeader from "@/components/PageHeader";
import AboutSection from "@/components/AboutSection";

export const metadata = {
  title: "About Us | Vastu Astrologers",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Us" />
      <AboutSection showButton={false} />
    </>
  );
}
