import { describe, expect, it } from "vitest";
import { chooseVisualization } from "@/lib/visualization-rules";

describe("visualization selection rules", () => {
  it("uses a sequence for handoffs between several actors", () => {
    expect(chooseVisualization({ goal: "process", actors: 4, handoffs: true })).toBe("sequence");
  });

  it("uses a flow for a causal explanation", () => {
    expect(chooseVisualization({ goal: "causality" })).toBe("flow");
  });

  it("uses a two-axis matrix for prioritization", () => {
    expect(chooseVisualization({ goal: "prioritize", numericAxes: 2 })).toBe("scatter");
  });

  it("uses ranked bars instead of a map when location is only a category", () => {
    expect(chooseVisualization({ goal: "geography", geographyEssential: false })).toBe("ranked-bars");
  });

  it("uses a line only when at least two periods exist", () => {
    expect(chooseVisualization({ goal: "trend", periods: 6 })).toBe("line");
    expect(chooseVisualization({ goal: "trend", periods: 1 })).toBe("metric");
  });

  it("uses a stacked bar for comparable shares of a whole", () => {
    expect(chooseVisualization({ goal: "composition", categories: 4, sharesOfWhole: true })).toBe("stacked-bar");
  });

  it("uses a 100-unit grid for percentage shares presented to a broad audience", () => {
    expect(chooseVisualization({ goal: "composition", categories: 2, sharesOfWhole: true, unitCount: 100 })).toBe("unit-chart");
  });

  it("uses a shared zero baseline for signed scenario comparisons", () => {
    expect(chooseVisualization({ goal: "compare", categories: 2, signedValues: true })).toBe("diverging-bars");
  });

  it("keeps one current value as a metric rather than inventing a chart", () => {
    expect(chooseVisualization({ goal: "compare", categories: 1 })).toBe("metric");
  });

  it("shows a data gap instead of plotting incomplete data", () => {
    expect(chooseVisualization({ goal: "compare", categories: 3, complete: false })).toBe("data-gap");
  });

  it("shows a data gap instead of comparing incompatible units", () => {
    expect(chooseVisualization({ goal: "composition", categories: 3, sharesOfWhole: true, comparableUnits: false })).toBe("data-gap");
  });
});
