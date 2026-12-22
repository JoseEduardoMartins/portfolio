import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import "../../i18n";
import MiniLink from "./MiniLink";

describe("MiniLink case study", () => {
  it("renders the case, its modules, the live link and the repository links", () => {
    render(
      <MemoryRouter initialEntries={["/work/mini-link"]}>
        <MiniLink />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "mini-link" })
    ).toBeInTheDocument();
    // 5 módulos, cada um com um h3.
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(5);

    const hrefs = screen
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));
    expect(hrefs).toContain("https://mini-link-frontend-eta.vercel.app/");
    expect(hrefs).toContain(
      "https://github.com/JoseEduardoMartins/mini-link-backend"
    );
    expect(hrefs).toContain(
      "https://github.com/JoseEduardoMartins/mini-link-frontend"
    );
    expect(document.title).toBe("mini-link — Eduardo Martins");
  });
});
