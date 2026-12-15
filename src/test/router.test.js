import { describe, expect, it } from "vitest";
import { reportIdFrom, reportPath } from "../router";

describe("router", () => {
  it("reads the project id from a lab report path", () => {
    expect(reportIdFrom("/lab/cell")).toBe("cell");
    expect(reportIdFrom("/lab/cell/")).toBe("cell");
    expect(reportIdFrom("/")).toBeNull();
    expect(reportIdFrom("/lab/")).toBeNull();
    expect(reportIdFrom("/lab/cell/extra")).toBeNull();
  });

  it("builds report paths", () => {
    expect(reportPath("ats")).toBe("/lab/ats");
  });
});
