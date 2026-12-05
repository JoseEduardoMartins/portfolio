import { useTranslation } from "react-i18next";
import Introduction from "../../sections/Introduction";
import About from "../../sections/About";
import useDocumentMeta from "../../hooks/useDocumentMeta";

const Home = () => {
  const { t } = useTranslation();
  useDocumentMeta({
    title: t("seo.home.title"),
    description: t("seo.home.description"),
  });

  return (
    <>
      <Introduction />
      <About />
    </>
  );
};

export default Home;
