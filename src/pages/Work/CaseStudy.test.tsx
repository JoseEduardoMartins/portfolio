import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import i18n from "../../i18n";
import works, { workTypeKey } from "../../data/works";
import CaseStudy from "./CaseStudy";

const renderCase = (workId: string) =>
  render(
    <MemoryRouter initialEntries={[`/work/${workId}`]}>
      <CaseStudy workId={workId} />
    </MemoryRouter>
  );

const hrefs = () =>
  screen.getAllByRole("link").map((link) => link.getAttribute("href"));

describe("CaseStudy", () => {
  it("renders mini-link with its modules, live link and repositories", () => {
    renderCase("mini-link");

    expect(
      screen.getByRole("heading", { level: 1, name: "mini-link" })
    ).toBeInTheDocument();
    // 5 módulos, cada um com um h3.
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(5);
    expect(hrefs()).toEqual(
      expect.arrayContaining([
        "https://mini-link-frontend-eta.vercel.app/",
        "https://github.com/JoseEduardoMartins/mini-link-backend",
        "https://github.com/JoseEduardoMartins/mini-link-frontend",
      ])
    );
    expect(document.title).toBe("mini-link — Eduardo Martins");
  });

  it("uses the custom live label and modules title when the work sets them", () => {
    renderCase("react-step-flow");

    expect(
      screen.getByRole("link", { name: i18n.t("works.labels.viewNpm") })
    ).toHaveAttribute(
      "href",
      "https://www.npmjs.com/package/@jose-eduardo-martins/react-step-flow"
    );
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: i18n.t("works.labels.featuresTitle"),
      })
    ).toBeInTheDocument();
  });

  it("renders a private work without any outbound buttons", () => {
    renderCase("pack-flow");

    expect(
      screen.getByRole("heading", { level: 1, name: "PackFlow" })
    ).toBeInTheDocument();
    // Só o link "voltar para Trabalhos".
    expect(hrefs()).toEqual(["/work"]);
  });

  it("renders nothing for an unknown work", () => {
    const { container } = renderCase("does-not-exist");
    expect(container).toBeEmptyDOMElement();
  });

  // Lê direto do recurso de cada idioma: i18n.exists cairia no fallback (pt-BR)
  // e esconderia uma tradução faltando em en-US ou es.
  it.each(["pt-BR", "en-US", "es"])(
    "has every text of every case translated in %s",
    (lng) => {
      const ns = String(i18n.options.defaultNS ?? "translation");
      const get = (key: string) => i18n.getResource(lng, ns, key);
      const missing: string[] = [];
      const check = (key: string | undefined, kind = "string") => {
        if (!key) return;
        const value = get(key);
        const ok =
          kind === "array"
            ? Array.isArray(value) && value.length > 0
            : typeof value === "string" && value.length > 0;
        if (!ok) missing.push(key);
      };

      for (const work of works) {
        check(workTypeKey(work));
        check(work.taglineKey);
        check(work.summaryKey);
        check(work.roleKey);
        check(work.liveLabelKey);
        check(work.modulesTitleKey);
        work.repos?.forEach((repo) => check(repo.labelKey));
        for (const component of work.components) {
          check(component.nameKey);
          check(component.descKey);
          check(component.tagsKey, "array");
          check(component.linkLabelKey);
        }
      }
      expect(missing).toEqual([]);
    }
  );
});
