import { Ref } from "react";
import { act, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import useReveal from "./useReveal";

type RevealEntry = Pick<IntersectionObserverEntry, "isIntersecting">;
type RevealCallback = (entries: RevealEntry[]) => void;

let trigger: RevealCallback;
const unobserve = vi.fn();
const disconnect = vi.fn();

beforeEach(() => {
  unobserve.mockClear();
  disconnect.mockClear();

  class ControllableObserver {
    constructor(callback: RevealCallback) {
      trigger = callback;
    }
    observe() {}
    unobserve = unobserve;
    disconnect = disconnect;
    takeRecords() {
      return [];
    }
  }

  globalThis.IntersectionObserver =
    ControllableObserver as unknown as typeof IntersectionObserver;
});

const Probe = () => {
  const ref = useReveal();
  return <div data-testid="target" ref={ref as Ref<HTMLDivElement>} />;
};

describe("useReveal", () => {
  it("adds is-visible and stops observing once it enters the viewport", () => {
    render(<Probe />);
    const target = screen.getByTestId("target");

    expect(target).not.toHaveClass("is-visible");

    act(() => trigger([{ isIntersecting: true }]));

    expect(target).toHaveClass("is-visible");
    expect(unobserve).toHaveBeenCalledTimes(1);
  });

  it("does nothing while the element stays out of view", () => {
    render(<Probe />);
    const target = screen.getByTestId("target");

    act(() => trigger([{ isIntersecting: false }]));

    expect(target).not.toHaveClass("is-visible");
    expect(unobserve).not.toHaveBeenCalled();
  });
});
