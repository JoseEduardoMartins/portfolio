import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import i18n from "../../../i18n";
import TranslateOptions from "./TranslateOptions";

describe("TranslateOptions", () => {
  afterEach(async () => {
    await act(() => i18n.changeLanguage("pt-BR"));
  });

  it("renders one button per language, named after it", async () => {
    await act(() => i18n.changeLanguage("pt-BR"));
    render(<TranslateOptions />);

    expect(screen.getByRole("group", { name: "Idioma" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Português" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Inglês" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("button", { name: "Espanhol" })).toHaveAttribute("aria-pressed", "false");
  });

  it("changes the language from the keyboard", async () => {
    await act(() => i18n.changeLanguage("pt-BR"));
    render(<TranslateOptions />);

    const user = userEvent.setup();
    await user.tab();
    expect(screen.getByRole("button", { name: "Português" })).toHaveFocus();
    await user.tab();
    await user.keyboard("{Enter}");

    expect(i18n.resolvedLanguage).toBe("en-US");
    expect(screen.getByRole("button", { name: "English" })).toHaveAttribute("aria-pressed", "true");
  });

  it("marks Spanish as selected for a regional variant such as es-ES", async () => {
    await act(() => i18n.changeLanguage("es-ES"));
    render(<TranslateOptions />);

    expect(screen.getByRole("button", { name: "Español" })).toHaveAttribute("aria-pressed", "true");
  });
});
