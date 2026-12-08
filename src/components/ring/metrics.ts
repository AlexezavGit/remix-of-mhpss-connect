import { dashboardFeed, type FeedItem } from "@/data/dashboard-feed";

const emptyMetric = (label: string): FeedItem => ({
  group: "providers",
  label,
  value: "—",
  hint: "Дані не підключено",
  delta: "flat",
  polarity: "neutral",
  source: "Рольовий кабінет",
});

export function contextNumbers(pathname: string): FeedItem[] {
  if (pathname.startsWith("/users/beneficiary")) {
    return ["Статус реабілітації", "Кошторис", "Зміна симптоматики"].map(emptyMetric);
  }
  if (pathname.startsWith("/users/provider")) {
    return ["Портфоліо", "Ранкінг", "Прогноз доходу", "Навантаження"].map(emptyMetric);
  }
  if (pathname.startsWith("/users/donor")) {
    return ["Портфель", "Ефективність", "Прогноз", "Рекомендація"].map(emptyMetric);
  }
  if (pathname.startsWith("/users/auditor")) {
    return ["Розбіжності", "Аномалії", "Стан джерел"].map(emptyMetric);
  }
  const pick = (labels: string[]) =>
    labels.map((l) => dashboardFeed.find((d) => d.label.includes(l))).filter(Boolean) as FeedItem[];
  if (pathname.startsWith("/finance") || pathname.startsWith("/solutions/finance")) {
    return pick(["Необх. фінансування", "локалізація", "ROI програми", "MHEI", "Gap"]);
  }
  if (pathname.startsWith("/sustainability") || pathname.startsWith("/solutions/sustainability")) {
    return pick(["Приватна практика (агрегована)", "Приватна практика (статист", "% завершення", "Повернення до ефективної", "Спроможність"]);
  }
  return pick(["Українців з потребою", "Спроможність", "Прогноз. вплив на ВВП", "ROI програми", "Gap"]);
}

const SHORT: [string, string][] = [
  ["Українців з потребою", "Потреба"],
  ["Спроможність", "Спроможність"],
  ["вплив на ВВП", "Втрати ВВП"],
  ["ROI", "ROI"],
  ["Gap", "Розрив"],
  ["Необх. фінансування", "Бюджет"],
  ["локалізація", "Локалізація"],
  ["MHEI", "MHEI"],
  ["Приватна практика (агрегована)", "Платформи"],
  ["Приватна практика (статист", "Тіньова практика"],
  ["% завершення", "Завершення"],
  ["Повернення до ефективної", "Повернення"],
];

export function shortCaption(label: string): string {
  const hit = SHORT.find(([k]) => label.includes(k));
  return hit ? hit[1] : label.split("·")[0].split("(")[0].trim().split(" ").slice(0, 2).join(" ");
}

/** Narrowest caption set — used below the `sm` breakpoint so the number row
 *  always fits on a single line, whatever the screen width. */
const TINY: [string, string][] = [
  ["Потреба", "Потреба"],
  ["Спроможність", "Спроможн."],
  ["Втрати ВВП", "ВВП"],
  ["Розрив", "Розрив"],
  ["Бюджет", "Бюджет"],
  ["Локалізація", "Локал."],
  ["Завершення", "Заверш."],
  ["Повернення", "Поверн."],
  ["Тіньова практика", "Тіньова"],
  ["Платформи", "Платф."],
];

export function tinyCaption(label: string): string {
  const short = shortCaption(label);
  const hit = TINY.find(([k]) => short.includes(k));
  return hit ? hit[1] : short;
}
