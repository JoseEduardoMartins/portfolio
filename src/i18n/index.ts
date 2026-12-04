import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

import translations from "./locales";

const i18nConfig = {
    resources: translations,
    fallbackLng: "pt-BR",
    defaultNS: "translations",
};

// Mantém o atributo lang do <html> em sincronia com o idioma ativo — importa
// para leitores de tela e para SEO (o HTML estático nasce como pt-BR).
const syncHtmlLang = (language: string) => {
    document.documentElement.lang = language || "pt-BR";
};

i18n.on("languageChanged", syncHtmlLang);

i18n.use(LanguageDetector).use(initReactI18next).init(i18nConfig);

syncHtmlLang(i18n.language);

export default i18n;
