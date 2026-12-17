import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Specimens from "../components/Specimens";
import { projects } from "../data/projects";

const checked = () => screen.getAllByRole("radio").filter((r) => r.getAttribute("aria-checked") === "true");

describe("slide tray", () => {
  it("shows every project, with the first one under the lens", () => {
    render(<Specimens />);
    expect(screen.getAllByRole("radio")).toHaveLength(projects.length);
    expect(checked()).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 3, name: projects[0].title })).toBeTruthy();
  });

  it("puts a clicked slide under the lens and links to its lab report", async () => {
    const user = userEvent.setup();
    render(<Specimens />);
    await user.click(screen.getByRole("radio", { name: "CryptoChat" }));
    expect(screen.getByRole("radio", { name: "CryptoChat" }).getAttribute("aria-checked")).toBe("true");
    expect(screen.getByRole("heading", { level: 3, name: "CryptoChat" })).toBeTruthy();
    expect(screen.getByRole("link", { name: /read the lab report/ }).getAttribute("href")).toBe("/lab/crypto");
    expect(screen.getByAltText(/CryptoChat home screen/).getAttribute("src")).toBe("/projects/cryptochat.webp");
  });

  it("moves through the tray with the arrow keys, Home and End", async () => {
    const user = userEvent.setup();
    render(<Specimens />);
    // Only the chosen slide is in the Tab order.
    expect(screen.getAllByRole("radio").filter((r) => r.tabIndex === 0)).toHaveLength(1);

    await user.tab();
    expect(document.activeElement).toBe(checked()[0]);

    await user.keyboard("{ArrowRight}");
    expect(checked()[0].textContent).toContain(projects[1].title);
    expect(document.activeElement).toBe(checked()[0]);

    await user.keyboard("{End}");
    expect(checked()[0].textContent).toContain(projects.at(-1).title);

    await user.keyboard("{ArrowRight}");
    expect(checked()[0].textContent).toContain(projects[0].title);

    await user.keyboard("{ArrowLeft}{Home}");
    expect(checked()[0].textContent).toContain(projects[0].title);
  });

  it("shows Spend Wise's wireframes, repo link and lab report", async () => {
    const user = userEvent.setup();
    render(<Specimens />);
    await user.click(screen.getByRole("radio", { name: "Spend Wise" }));
    expect(screen.getByAltText(/Spend Wise wireframes/).getAttribute("src")).toBe("/projects/spend-wise.webp");
    expect(screen.getByRole("link", { name: /GitHub/ }).getAttribute("href")).toBe("https://github.com/eppm27/SpendWise");
    expect(screen.getByRole("link", { name: /read the lab report/ }).getAttribute("href")).toBe("/lab/spend");
  });
});
