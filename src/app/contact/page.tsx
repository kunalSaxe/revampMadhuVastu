import PageHeader from "@/components/PageHeader";
import ContactContent from "@/components/ContactContent";

export const metadata = {
  title: "Contact | Vastu Astrologers",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" />
      <ContactContent />
    </>
  );
}
