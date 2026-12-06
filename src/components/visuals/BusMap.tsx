import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Database, GitBranch, Landmark, ShieldCheck, WalletCards } from "lucide-react";
import { useT } from "@/i18n";

export type BusItem = { n: string; title: string; product: string; text: string; status: string };

const icons = [Database, ShieldCheck, WalletCards, Landmark];

/** Connected architecture map with one readable detail panel instead of four dense cards. */
const BusMap = ({ buses, trainText }: { buses: BusItem[]; trainText: string }) => {
  const { lang } = useT();
  const en = lang === "en";
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const selected = buses[active];

  return (
    <div>
      <ol className="relative grid grid-cols-2 xl:grid-cols-4 gap-2 sm:gap-3" aria-label={en ? "Select one of four connected buses" : "Оберіть одну з чотирьох з’єднаних шин"}>
        <span className="hidden xl:block absolute left-[12.5%] right-[12.5%] top-10 h-px bg-border" aria-hidden />
        {buses.map((bus, index) => {
          const Icon = icons[index] ?? Database;
          const selectedState = active === index;
          return (
            <li key={bus.n} className="relative min-w-0">
              <button
                type="button"
                aria-pressed={selectedState}
                aria-controls="bus-detail"
                onClick={() => setActive(index)}
                className={`w-full h-full min-h-32 rounded-lg border p-3 sm:p-4 text-left transition-colors ${selectedState ? "border-accent bg-accent/10" : "border-border bg-background/30 hover:border-accent/45"}`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className={`font-mono text-[10px] ${selectedState ? "text-accent" : "text-muted-foreground"}`}>{bus.n}</span>
                  <span className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border ${selectedState ? "border-accent bg-accent text-accent-foreground" : "border-border bg-card text-secondary-foreground"}`}><Icon className="h-4 w-4" aria-hidden /></span>
                </span>
                <span lang={en ? "en" : "uk"} className="block font-display text-[13px] sm:text-base font-bold text-foreground mt-3 leading-snug hyphens-auto break-words">{bus.title}</span>
                <span className="block font-mono text-[9px] text-muted-foreground mt-2 break-words">{bus.product}</span>
              </button>
              {index < buses.length - 1 && <ArrowRight className="hidden xl:block absolute -right-2.5 top-9 h-4 w-4 text-muted-foreground" aria-hidden />}
            </li>
          );
        })}
      </ol>

      <div className="flex justify-center py-2" aria-hidden><ArrowDown className="h-4 w-4 text-muted-foreground" /></div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          id="bus-detail"
          key={selected.n}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
          transition={{ duration: 0.18 }}
          className="rounded-lg border border-accent/30 bg-accent/5 p-5 md:p-6"
          aria-live="polite"
        >
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">{selected.n} · {selected.product}</div>
          <h3 className="font-display text-xl font-bold text-foreground mt-2">{selected.title}</h3>
          <p className="text-sm md:text-base text-secondary-foreground leading-relaxed mt-2">{selected.text}</p>
          <p className="text-xs text-muted-foreground border-t border-border/50 mt-4 pt-3">{selected.status}</p>
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 rounded-lg border border-dashed border-primary/40 bg-primary/5 p-4 flex gap-3 items-start">
        <GitBranch className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden />
        <div><strong className="font-display text-foreground">Train-for-Care</strong><p className="text-sm text-secondary-foreground mt-1">{trainText}</p></div>
      </div>
      <p className="text-[11px] text-muted-foreground mt-3">{en ? "Select a bus to inspect its role and readiness. The connecting line shows dependency, not a completed integration." : "Оберіть шину, щоб побачити її роль і готовність. З’єднувальна лінія показує залежність, а не завершену інтеграцію."}</p>
    </div>
  );
};

export default BusMap;
