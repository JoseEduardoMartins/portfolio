import i18next from "i18next";
import { describe, expect, it } from "vitest";
import { i18nConfig } from ".";

// Simula o idioma que o LanguageDetector entregaria a partir do navegador.
const resolve = async (detected: string) => {
  const instance = i18next.createInstance();
  await instance.init({ ...i18nConfig, lng: detected });
  return instance;
};

describe("i18n language resolution", () => {
  it.each([
    ["en-GB", "en-US"],
    ["en", "en-US"],
    ["en-US", "en-US"],
    ["es-ES", "es"],
    ["es-419", "es"],
    ["pt", "pt-BR"],
    ["pt-PT", "pt-BR"],
    ["fr-FR", "pt-BR"],
  ])("resolves a browser in %s to the %s translations", async (detected, expected) => {
    const instance = await resolve(detected);
    expect(instance.resolvedLanguage).toBe(expected);
  });

  it("shows English text to a browser in en-GB", async () => {
    const instance = await resolve("en-GB");
    expect(instance.t("translateOptions.english")).toBe("English");
  });
});
