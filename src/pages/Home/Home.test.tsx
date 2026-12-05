import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import "../../i18n";
import Home from "./Home";

describe("Home page", () => {
  it("renders its sections and sets the document title", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Home />
      </MemoryRouter>
    );

    expect(screen.getAllByRole("heading").length).toBeGreaterThan(0);
    expect(document.title).toContain("Eduardo Martins");
  });
});
