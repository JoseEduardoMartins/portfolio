import { useTranslation } from "react-i18next";
import ContactSection from "../../sections/Contact";
import useDocumentMeta from "../../hooks/useDocumentMeta";

const Contact = () => {
  const { t } = useTranslation();
  useDocumentMeta({
    title: t("seo.contact.title"),
    description: t("seo.contact.description"),
  });

  return (
    <div className="pt-[70px]">
      <ContactSection />
    </div>
  );
};

export default Contact;
