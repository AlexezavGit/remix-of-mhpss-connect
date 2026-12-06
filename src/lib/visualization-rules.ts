export type VisualizationGoal =
  | "status"
  | "compare"
  | "trend"
  | "composition"
  | "process"
  | "causality"
  | "prioritize"
  | "geography"
  | "hierarchy";

export type VisualizationKind =
  | "metric"
  | "status-table"
  | "horizontal-bars"
  | "diverging-bars"
  | "line"
  | "stacked-bar"
  | "unit-chart"
  | "sequence"
  | "flow"
  | "scatter"
  | "map"
  | "ranked-bars"
  | "tree"
  | "data-gap";

export type VisualizationInput = {
  goal: VisualizationGoal;
  actors?: number;
  handoffs?: boolean;
  categories?: number;
  periods?: number;
  numericAxes?: number;
  sharesOfWhole?: boolean;
  signedValues?: boolean;
  unitCount?: number;
  comparableUnits?: boolean;
  complete?: boolean;
  geographyEssential?: boolean;
};

/**
 * Deterministic chart selection. Data sufficiency and comparability are gates,
 * not footnotes: an attractive chart must never invent a relationship.
 */
export function chooseVisualization(input: VisualizationInput): VisualizationKind {
  if (input.complete === false || input.comparableUnits === false) return "data-gap";

  switch (input.goal) {
    case "process":
      return (input.actors ?? 0) > 1 || input.handoffs ? "sequence" : "flow";
    case "causality":
      return "flow";
    case "prioritize":
      return input.numericAxes === 2 ? "scatter" : "ranked-bars";
    case "trend":
      return (input.periods ?? 0) >= 2 ? "line" : "metric";
    case "composition":
      if (!input.sharesOfWhole || (input.categories ?? 0) < 2) return "horizontal-bars";
      return input.unitCount === 100 ? "unit-chart" : "stacked-bar";
    case "compare":
      if ((input.categories ?? 0) === 1) return "metric";
      return input.signedValues ? "diverging-bars" : "horizontal-bars";
    case "geography":
      return input.geographyEssential ? "map" : "ranked-bars";
    case "hierarchy":
      return "tree";
    case "status":
      return (input.categories ?? 0) > 1 ? "status-table" : "metric";
  }
}

export const VISUALIZATION_LABELS: Record<VisualizationKind, { ua: string; en: string }> = {
  metric: { ua: "Ключовий показник", en: "Key metric" },
  "status-table": { ua: "Таблиця станів", en: "Status table" },
  "horizontal-bars": { ua: "Горизонтальні смуги", en: "Horizontal bars" },
  "diverging-bars": { ua: "Смуги навколо нуля", en: "Diverging bars" },
  line: { ua: "Лінійний графік", en: "Line chart" },
  "stacked-bar": { ua: "Складена смуга", en: "Stacked bar" },
  "unit-chart": { ua: "Сітка часток", en: "Unit chart" },
  sequence: { ua: "Секвенційна схема", en: "Sequence diagram" },
  flow: { ua: "Ланцюг причин і наслідків", en: "Cause-and-effect flow" },
  scatter: { ua: "Матриця двох оцінок", en: "Two-axis matrix" },
  map: { ua: "Карта", en: "Map" },
  "ranked-bars": { ua: "Ранжовані смуги", en: "Ranked bars" },
  tree: { ua: "Ієрархічне дерево", en: "Hierarchy tree" },
  "data-gap": { ua: "Прогалина даних", en: "Data gap" },
};
