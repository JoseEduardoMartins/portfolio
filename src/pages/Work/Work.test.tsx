import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import i18n from "../../i18n";
import works, { workCategories } from "../../data/works";
import Work from "./Work";

// A seção de repositórios busca no GitHub; aqui só interessa a divisão dos cases.
vi.mock("../../sections/Repositories", () => ({ default: () => null }));

const renderWork = () =>
  render(
    <MemoryRouter initialEntries={["/work"]}>
      <Work />
    </MemoryRouter>
  );

describe("Work page", () => {
  it("groups every work under the section of its category, in order", () => {
    renderWork();

    const sections = screen
      .getAllByRole("region")
      .filter((section) => workCategories.includes(section.id as never));
    expect(sections.map((section) => section.id)).toEqual(workCategories);

    for (const section of sections) {
      const expected = works
        .filter((work) => work.category === section.id)
        .map((work) => work.route);
      const links = within(section)
        .getAllByRole("link")
        .map((link) => link.getAttribute("href"));
      expect(links).toEqual(expected);
    }
  });

  it("names each section after its title", () => {
    renderWork();

    for (const category of workCategories) {
      expect(
        screen.getByRole("region", {
          name: i18n.t(`pages.work.sections.${category}.title`),
        })
      ).toHaveAttribute("id", category);
    }
  });

  it("offers a jump link to each section with its count", () => {
    renderWork();

    const nav = screen.getByRole("navigation", {
      name: i18n.t("pages.work.jumpTo"),
    });
    const chips = within(nav).getAllByRole("link");
    expect(chips.map((chip) => chip.getAttribute("href"))).toEqual([
      ...workCategories.map((category) => `#${category}`),
      "#repositories",
    ]);
    for (const category of workCategories) {
      const count = works.filter((work) => work.category === category).length;
      const chip = chips.find(
        (link) => link.getAttribute("href") === `#${category}`
      );
      expect(chip).toHaveTextContent(String(count));
    }
  });
});
