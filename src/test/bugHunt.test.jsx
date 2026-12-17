import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import BugHunt from "../components/BugHunt";
import { inWords, projects } from "../data/projects";

// One runaway bug per project.
const TOTAL = projects.length;

const RUNNER = "A runaway bug! Catch it";

describe("catch-the-bug game", () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] }));
  afterEach(() => vi.useRealTimers());

  it("releases a bug after a few seconds, and catching it fills the jar", async () => {
    render(<BugHunt active />);
    expect(screen.queryByRole("button", { name: RUNNER })).toBeNull();

    await act(() => vi.advanceTimersByTimeAsync(6000));
    const runner = screen.getByRole("button", { name: RUNNER });
    // Moving targets stay out of the Tab order; the jar's dialog has a keyboard route.
    expect(runner.tabIndex).toBe(-1);

    await act(async () => fireEvent.click(runner));
    await act(() => vi.advanceTimersByTimeAsync(500));
    expect(screen.queryByRole("button", { name: RUNNER })).toBeNull();
    expect(screen.getByRole("button", { name: new RegExp(`Specimen jar: 1 of ${TOTAL}`) })).toBeTruthy();
    expect(localStorage.getItem("eilab-caught")).toBe("1");
  });

  it("unlocks the résumé when the last bug is caught", async () => {
    localStorage.setItem("eilab-caught", String(TOTAL - 1));
    render(<BugHunt active />);
    await act(() => vi.advanceTimersByTimeAsync(16000));
    await act(async () => fireEvent.click(screen.getByRole("button", { name: RUNNER })));
    await act(() => vi.advanceTimersByTimeAsync(1500));

    expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalled();
    expect(screen.getByText(`You caught all ${inWords(TOTAL)}!`)).toBeTruthy();
    expect(screen.getByRole("link", { name: "download résumé" }).getAttribute("href")).toBe("/Ei-Phyu-Phyu-Mon-CV.pdf");
  });

  it("offers the résumé to anyone who skips the chase", () => {
    render(<BugHunt active />);
    expect(screen.getByText(/Here's the résumé anyway/).getAttribute("href")).toBe("/Ei-Phyu-Phyu-Mon-CV.pdf");
  });
});
