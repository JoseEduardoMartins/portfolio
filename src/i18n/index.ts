import i18n, { InitOptions } from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

import translations from "./locales";

export const DEFAULT_LANGUAGE = "pt-BR";

export const i18nConfig: InitOptions = {
    resources: translations,
    // Os recursos são regionais (pt-BR, en-US) mas o navegador pode reportar
    // qualquer variante (en-GB, en, es-419...). O fallback por idioma base
    // leva toda variante de inglês para en-US; o resto cai em pt-BR.
    fallbackLng: {
        en: ["en-US"],
        es: ["es"],
        default: [DEFAULT_LANGUAGE],
    },
    defaultNS: "translations",
};

/**
 * Idioma cujas traduções estão de fato na tela (pt-BR, en-US ou es). Use isto,
 * e não `i18n.language`, que guarda o idioma detectado (ex.: en-GB, es-ES).
 */
export const getActiveLanguage = (instance = i18n): string =>
    instance.resolvedLanguage || DEFAULT_LANGUAGE;

// Mantém o atributo lang do <html> em sincronia com o idioma exibido — importa
// para leitores de tela e para SEO (o HTML estático nasce como pt-BR).
const syncHtmlLang = () => {
    document.documentElement.lang = getActiveLanguage();
};

i18n.on("languageChanged", syncHtmlLang);

i18n.use(LanguageDetector).use(initReactI18next).init(i18nConfig);

syncHtmlLang();

export default i18n;
