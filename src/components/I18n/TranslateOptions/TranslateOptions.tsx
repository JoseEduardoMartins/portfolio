import { useTranslation } from "react-i18next";
import Flag from "../Flag";
import { BrasilFlag, EuaFlag, SpainFlag } from "../../../assets/flags";
import { getActiveLanguage } from "../../../i18n";

const languages = [
  { code: "pt-BR", labelKey: "translateOptions.portuguese", image: BrasilFlag },
  { code: "en-US", labelKey: "translateOptions.english", image: EuaFlag },
  { code: "es", labelKey: "translateOptions.spanish", image: SpainFlag },
];

const TranslateOptions = () => {
  const { i18n, t } = useTranslation();
  const selectedLanguage = getActiveLanguage(i18n);

  return (
    <div
      role="group"
      aria-label={t("translateOptions.label")}
      className="flex flex-row items-center mx-2 gap-[5px]"
    >
      {languages.map((language) => (
        <Flag
          key={language.code}
          label={t(language.labelKey)}
          image={language.image}
          isSelected={selectedLanguage === language.code}
          onClick={() => i18n.changeLanguage(language.code)}
        />
      ))}
    </div>
  );
};

export default TranslateOptions;
