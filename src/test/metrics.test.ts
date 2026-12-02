import { describe, expect, it } from "vitest";
import { contextNumbers } from "@/components/ring/metrics";

describe("role-specific metric strip", () => {
  it("shows the three beneficiary questions without invented values", () => {
    const items = contextNumbers("/users/beneficiary");
    expect(items.map((item) => item.label)).toEqual(["Статус реабілітації", "Кошторис", "Зміна симптоматики"]);
    expect(items.every((item) => item.value === "—")).toBe(true);
  });

  it("shows portfolio, ranking, income and workload for providers", () => {
    expect(contextNumbers("/users/provider").map((item) => item.label)).toEqual(["Портфоліо", "Ранкінг", "Прогноз доходу", "Навантаження"]);
  });

  it("shows portfolio, effectiveness, forecast and recommendation for patrons", () => {
    expect(contextNumbers("/users/donor").map((item) => item.label)).toEqual(["Портфель", "Ефективність", "Прогноз", "Рекомендація"]);
  });

  it("shows discrepancies, anomalies and source status for auditors", () => {
    expect(contextNumbers("/users/auditor").map((item) => item.label)).toEqual(["Розбіжності", "Аномалії", "Стан джерел"]);
  });
});
