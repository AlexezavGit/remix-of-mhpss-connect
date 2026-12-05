import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useT } from "@/i18n";

type Focus = "all" | "covered" | "gap";

/** A 100-unit composition: each cell is one percentage point, not a person count. */
const CoverageGrid = () => {
  const { lang } = useT();
  const en = lang === "en";
  const reduceMotion = useReducedMotion();
  const [focus, setFocus] = useState<Focus>("all");

  const options: { id: Focus; label: string }[] = [
    { id: "all", label: en ? "Whole model" : "Вся модель" },
    { id: "covered", label: en ? "38 covered" : "38 охоплено" },
    { id: "gap", label: en ? "62 not covered" : "62 не охоплено" },
  ];

  return (
    <div className="grid lg:grid-cols-[0.68fr_1.32fr] gap-7 lg:gap-10 items-center">
      <div className="max-w-sm">
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground mb-3">
          {en ? "Separate key metric" : "Окремий ключовий показник"}
        </div>
        <div className="font-mono text-4xl md:text-5xl text-primary">{en ? "3.9M" : "3,9 млн"}</div>
        <div className="font-display font-bold text-foreground mt-3 leading-snug">
          {en ? "people with a specialised-support need" : "людей потребують спеціалізованої допомоги"}
        </div>
        <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
          {en ? "WHO 2024 baseline · static value. This absolute number is not subtracted from the percentage model." : "Базовий рядок WHO 2024 · статичне значення. Це абсолютне число не віднімається від відсоткової моделі."}
        </p>
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label={en ? "Highlight part of the coverage model" : "Підсвітити частину моделі покриття"}>
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={focus === option.id}
              onClick={() => setFocus(option.id)}
              className={`min-h-10 px-3 rounded-full border text-xs transition-colors ${focus === option.id ? "border-accent bg-accent/10 text-accent" : "border-border text-secondary-foreground hover:text-foreground hover:border-accent/50"}`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div
          className="grid grid-cols-10 gap-1 sm:gap-1.5 max-w-[520px]"
          role="img"
          aria-label={en ? "Out of 100 model units, 38 are covered and 62 are not covered" : "Із 100 одиниць моделі 38 охоплено, а 62 не охоплено"}
        >
          {Array.from({ length: 100 }, (_, index) => {
            const covered = index < 38;
            const part = covered ? "covered" : "gap";
            const dimmed = focus !== "all" && focus !== part;
            return (
              <motion.span
                key={index}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.65 }}
                whileInView={{ opacity: dimmed ? 0.16 : 1, scale: 1 }}
                animate={{ opacity: dimmed ? 0.16 : 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: reduceMotion ? 0 : index * 0.004 }}
                className={`aspect-square rounded-[2px] border transition-colors ${covered ? "bg-accent border-accent/50" : "bg-[hsl(var(--coral)/0.13)] border-[hsl(var(--coral)/0.45)]"}`}
                aria-hidden
              />
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-5 text-xs text-secondary-foreground">
          <span className="inline-flex items-center gap-2"><span className="w-3 h-3 rounded-[2px] bg-accent" aria-hidden />{en ? "Modelled coverage · 38%" : "Модельне покриття · 38%"}</span>
          <span className="inline-flex items-center gap-2"><span className="w-3 h-3 rounded-[2px] bg-[hsl(var(--coral)/0.2)] border border-[hsl(var(--coral)/0.55)]" aria-hidden />{en ? "Uncovered share · 62%" : "Незакрита частина · 62%"}</span>
        </div>
        <p className="text-[11px] text-muted-foreground mt-2">{en ? "One cell = one percentage point of the model, not one person." : "Одна клітинка = один відсотковий пункт моделі, а не одна людина."}</p>
      </div>
    </div>
  );
};

export default CoverageGrid;
