import { ReactNode } from "react";
import { renderHook } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import useDocumentMeta from "./useDocumentMeta";

const wrapperFor = (path: string) =>
  function Wrapper({ children }: { children: ReactNode }) {
    return <MemoryRouter initialEntries={[path]}>{children}</MemoryRouter>;
  };

const metaContent = (selector: string) =>
  document.head.querySelector(selector)?.getAttribute("content");

describe("useDocumentMeta", () => {
  it("sets title, description, social and canonical tags for the route", () => {
    renderHook(() => useDocumentMeta({ title: "Journey", description: "My path" }), {
      wrapper: wrapperFor("/journey"),
    });

    expect(document.title).toBe("Journey");
    expect(metaContent('meta[name="description"]')).toBe("My path");
    expect(metaContent('meta[property="og:title"]')).toBe("Journey");
    expect(metaContent('meta[name="twitter:description"]')).toBe("My path");
    expect(metaContent('meta[property="og:url"]')).toBe(
      "https://eduardomartins.dev/journey"
    );
    expect(
      document.head
        .querySelector('link[rel="canonical"]')
        ?.getAttribute("href")
    ).toBe("https://eduardomartins.dev/journey");
  });

  it("uses the bare origin as canonical for the home route", () => {
    renderHook(() => useDocumentMeta({ title: "Home" }), {
      wrapper: wrapperFor("/"),
    });

    expect(metaContent('meta[property="og:url"]')).toBe(
      "https://eduardomartins.dev"
    );
  });
});
