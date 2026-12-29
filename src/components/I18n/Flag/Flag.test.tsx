import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Flag from "./Flag";

describe("Flag", () => {
  it("renders a button named after the language, with a decorative image", () => {
    const { container } = render(
      <Flag image="brasil.svg" label="Português" isSelected={false} />
    );

    expect(screen.getByRole("button", { name: "Português" })).toBeInTheDocument();
    const img = container.querySelector("img");
    expect(img).toHaveAttribute("src", "brasil.svg");
    expect(img).toHaveAttribute("alt", "");
  });

  it("is pressed and in color when selected", () => {
    const { container } = render(
      <Flag image="brasil.svg" label="Português" isSelected />
    );

    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
    expect(container.querySelector("img")).toHaveClass("grayscale-0");
  });

  it("is not pressed and grayscale when not selected", () => {
    const { container } = render(
      <Flag image="brasil.svg" label="Português" isSelected={false} />
    );

    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "false");
    expect(container.querySelector("img")).toHaveClass("grayscale");
  });

  it("can be activated from the keyboard", async () => {
    const onClick = vi.fn();
    render(
      <Flag image="brasil.svg" label="Português" isSelected={false} onClick={onClick} />
    );

    const user = userEvent.setup();
    await user.tab();
    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledOnce();
  });
});
