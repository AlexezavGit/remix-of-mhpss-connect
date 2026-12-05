import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { useT } from "@/i18n";

type Scenario = "all" | "fragmentation" | "integration";

/** Diverging scenario estimates share a zero line and one absolute scale. */
const ScenarioBalance = () => {
  const { lang } = useT();
  const en = lang === "en";
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<Scenario>("all");
  const max = 6.49;
  const integrationWidth = (5.59 / max) * 100;

  const scenarios = [
    {
      id: "fragmentation" as const,
      title: en ? "Continued fragmentation" : "Продовження фрагментації",
      value: en ? "−$6.49bn" : "−6,49 млрд $",
      note: en ? "Modelled adverse economic effect" : "Модельний несприятливий економічний ефект",
      icon: ArrowDownLeft,
      tone: "text-[hsl(var(--coral))]",
      bar: "bg-[hsl(var(--coral)/0.72)]",
    },
    {
      id: "integration" as const,
      title: en ? "Integration scenario" : "Сценарій інтеграції",
      value: en ? "+$5.59bn" : "+5,59 млрд $",
      note: en ? "Modelled potential economic effect" : "Модельний потенційний економічний ефект",
      icon: ArrowUpRight,
      tone: "text-emerald",
      bar: "bg-emerald/70",
    },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 gap-5 sm:gap-8">
        {scenarios.map((scenario, index) => {
          const Icon = scenario.icon;
          const selected = active === scenario.id;
          const dimmed = active !== "all" && !selected;
          return (
            <button
              key={scenario.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(selected ? "all" : scenario.id)}
              className={`text-left min-w-0 transition-opacity ${index === 0 ? "pr-4 sm:pr-8" : "pl-4 sm:pl-8"} ${dimmed ? "opacity-35" : "opacity-100"}`}
            >
              <span className={`flex items-center gap-2 ${index === 0 ? "sm:flex-row-reverse sm:text-right" : ""} ${scenario.tone}`}>
                <Icon className="h-5 w-5 shrink-0" aria-hidden />
                <span className="font-mono text-lg sm:text-2xl whitespace-nowrap">{scenario.value}</span>
              </span>
              <span className={`block font-display text-sm sm:text-base font-bold text-foreground mt-3 ${index === 0 ? "sm:text-right" : ""}`}>{scenario.title}</span>
              <span className={`block text-[11px] sm:text-xs text-muted-foreground mt-1 leading-relaxed ${index === 0 ? "sm:text-right" : ""}`}>{scenario.note}</span>
            </button>
          );
        })}
      </div>

      <div className="relative mt-7" role="img" aria-label={en ? "Diverging scenario bars: fragmentation minus 6.49 billion dollars, integration plus 5.59 billion dollars, on one scale" : "Розгалужені смуги сценаріїв: фрагментація мінус 6,49 млрд доларів, інтеграція плюс 5,59 млрд доларів, на одній шкалі"}>
        <span className="absolute left-1/2 top-0 bottom-0 w-px bg-foreground/35" aria-hidden />
        <div className="space-y-4">
          {scenarios.map((scenario, index) => {
            const dimmed = active !== "all" && active !== scenario.id;
            const width = index === 0 ? 100 : integrationWidth;
            return (
              <div key={scenario.id} className={`grid grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] gap-0 h-8 transition-opacity ${dimmed ? "opacity-20" : "opacity-100"}`}>
                <div className="flex justify-end items-center pr-2 sm:pr-3">
                  {index === 0 && <motion.div initial={reduceMotion ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} className={`h-full origin-right rounded-l-sm ${scenario.bar}`} style={{ width: `${width}%` }} />}
                </div>
                <span />
                <div className="flex items-center pl-2 sm:pl-3">
                  {index === 1 && <motion.div initial={reduceMotion ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} className={`h-full origin-left rounded-r-sm ${scenario.bar}`} style={{ width: `${width}%` }} />}
                </div>
              </div>
            );
          })}
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 rounded-full bg-card border border-border px-2 py-1 font-mono text-[10px] text-muted-foreground">0</div>
      </div>

      <div className="flex items-center justify-between gap-3 mt-3 text-[10px] font-mono text-muted-foreground">
        <span>{en ? "−6.5" : "−6,5"}</span>
        <button type="button" onClick={() => setActive("all")} className="min-h-9 px-3 text-accent hover:text-foreground transition-colors">
          {active === "all" ? (en ? "Select a scenario to isolate it" : "Оберіть сценарій, щоб ізолювати його") : (en ? "Show both scenarios" : "Показати обидва сценарії")}
        </button>
        <span>{en ? "+$6.5bn" : "+6,5 млрд $"}</span>
      </div>
    </div>
  );
};

export default ScenarioBalance;
