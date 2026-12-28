import { act, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import i18n from "../../i18n";
import Introduction from "./Introduction";

const renderIntroduction = () =>
  render(
    <MemoryRouter>
      <Introduction />
    </MemoryRouter>
  );

describe("Introduction resume link", () => {
  afterEach(async () => {
    await act(() => i18n.changeLanguage("pt-BR"));
  });

  it.each([
    ["pt-BR", "Baixar currículo", "resume-portuguese"],
    ["en-GB", "Download resume", "resume-english"],
    ["es-ES", "Descargar CV", "resume-spanish"],
  ])("offers the right resume to a browser in %s", async (detected, label, file) => {
    await act(() => i18n.changeLanguage(detected));
    renderIntroduction();

    expect(screen.getByRole("link", { name: label })).toHaveAttribute(
      "href",
      expect.stringContaining(file)
    );
  });
});
