import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import "../../i18n";
import Journey from "./Journey";

describe("Journey page", () => {
  it("renders experience, skills and education with a route title", () => {
    render(
      <MemoryRouter initialEntries={["/journey"]}>
        <Journey />
      </MemoryRouter>
    );

    expect(screen.getAllByRole("heading").length).toBeGreaterThan(0);
    expect(document.title).toContain("Eduardo Martins");
  });
});
