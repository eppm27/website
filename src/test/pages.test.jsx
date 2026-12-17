import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "../App";

const visit = (path) => {
  window.history.replaceState({}, "", path);
  return render(<App />);
};

describe("pages", () => {
  it("renders a lab report at its own address", async () => {
    visit("/lab/cell");
    expect(await screen.findByRole("heading", { level: 1, name: "Interactive Cell Annotation Platform" })).toBeTruthy();
    for (const part of ["Aim", "Method", "Results", "Discussion"]) {
      expect(screen.getByRole("heading", { level: 2, name: part })).toBeTruthy();
    }
    expect(document.title).toContain("Interactive Cell Annotation Platform");
  });

  it("opens a report from the home page without reloading", async () => {
    const user = userEvent.setup();
    visit("/");
    await user.click(screen.getByRole("link", { name: /read the lab report/ }));
    expect(window.location.pathname).toBe("/lab/adventure");
    expect(await screen.findByRole("heading", { level: 1, name: "Coding Adventure" })).toBeTruthy();

    await user.click(screen.getByRole("link", { name: /Interactive Cell Annotation Platform →/ }));
    expect(window.location.pathname).toBe("/lab/cell");
    expect(await screen.findByRole("heading", { level: 1, name: "Interactive Cell Annotation Platform" })).toBeTruthy();
  });

  it("goes back to the home page from a report", async () => {
    const user = userEvent.setup();
    visit("/lab/ats");
    await screen.findByRole("heading", { level: 1, name: "Can You Pass the ATS?" });
    await user.click(screen.getByRole("link", { name: /back to the slide tray/ }));
    expect(window.location.pathname).toBe("/");
    expect(window.location.hash).toBe("#specimens");
    expect(screen.getByRole("heading", { level: 2, name: "Specimens" })).toBeTruthy();
  });

  it("moves old #/lab/ links to the real address", async () => {
    visit("/#/lab/analyzer");
    expect(await screen.findByRole("heading", { level: 1, name: "Instagram Connection Analyzer" })).toBeTruthy();
    expect(window.location.pathname).toBe("/lab/analyzer");
  });

  it("shows the empty slide for unknown addresses", () => {
    visit("/lab/nothing-here");
    expect(screen.getByRole("heading", { level: 1, name: "This slide is empty" })).toBeTruthy();
  });

  it("shows extra figures in a lab report that has a gallery", () => {
    visit("/lab/crypto");
    expect(screen.getByRole("heading", { level: 1, name: "CryptoChat" })).toBeTruthy();
    expect(screen.getByAltText(/Bit answering How is Bitcoin performing/)).toBeTruthy();
    expect(screen.getByText(/fig\. 4:/)).toBeTruthy();
  });

  it("labels fig. 1 with the project's own caption when it has one", () => {
    visit("/lab/spend");
    expect(screen.getByRole("heading", { level: 1, name: "Spend Wise" })).toBeTruthy();
    expect(screen.getByText("fig. 1: wireframes for the dashboard, reports and AI tips")).toBeTruthy();
    expect(screen.getByText("fig. 4: wireframes: settings, profile and currency")).toBeTruthy();
  });
});

describe("reduced motion", () => {
  it("leaves out the scroll zoom without errors", async () => {
    const errors = [];
    const onError = (event) => errors.push(event.error ?? event.message);
    window.addEventListener("error", onError);
    visit("/");
    // Let a few animation frames run, which is when a missing scroll target would throw.
    await new Promise((resolve) => setTimeout(resolve, 100));
    window.removeEventListener("error", onError);
    expect(document.querySelector(".dive")).toBeNull();
    expect(errors).toEqual([]);
  });
});
