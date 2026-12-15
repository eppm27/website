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

  it("shows the empty slide for unknown addresses, including projects without a report", () => {
    visit("/lab/spend");
    expect(screen.getByRole("heading", { level: 1, name: "This slide is empty" })).toBeTruthy();
  });
});
