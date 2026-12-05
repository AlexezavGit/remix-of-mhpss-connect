import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DatabaseZap, ScanSearch } from "lucide-react";
import { useT } from "@/i18n";

type Lens = { title: string; question: string; needed: string };

/** Diagnostic tree: selecting a lens reveals its question and missing evidence. */
const MheiExplorer = () => {
  const { lang } = useT();
  const en = lang === "en";
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  const lenses: Lens[] = en ? [
    { title: "Need and value", question: "Is the observed need matched to a service that can change functioning?", needed: "Population denominator, need definition, service value and observation period." },
    { title: "Private practice", question: "Can suitable providers participate legally and sustainably?", needed: "Active-provider count, practice status, capacity and agreed participation rules." },
    { title: "Available and funded hours", question: "Are clinically suitable hours both available and financed?", needed: "Available hours, funded hours, protocol and a shared time period." },
    { title: "Veteran return", question: "Does recovery lead to durable return to everyday roles and work?", needed: "Cohort, functioning measure, return definition and follow-up interval." },
    { title: "Data comparability", question: "Can sources be compared without hiding different definitions?", needed: "Data dictionary, dates, missingness, denominator and transformation method." },
  ] : [
    { title: "Потреба й цінність", question: "Чи відповідає виявлена потреба послузі, здатній змінити функціонування?", needed: "Чисельність населення, визначення потреби, цінність послуги та період спостереження." },
    { title: "Приватна практика", question: "Чи можуть відповідні фахівці працювати легально й стійко?", needed: "Кількість активних фахівців, статус практики, місткість і погоджені правила участі." },
    { title: "Доступні й профінансовані години", question: "Чи доступні клінічно відповідні години і чи мають вони фінансування?", needed: "Доступні години, профінансовані години, протокол і спільний період." },
    { title: "Повернення ветеранів", question: "Чи веде відновлення до стійкого повернення до щоденних ролей і праці?", needed: "Когорта, міра функціонування, визначення повернення та інтервал подальшого спостереження." },
    { title: "Зіставність даних", question: "Чи можна порівнювати джерела, не приховуючи різниці у визначеннях?", needed: "Словник даних, дати, пропуски, знаменник і метод трансформації." },
  ];

  const lens = lenses[active];

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/5 px-3 py-2 font-mono text-xs text-accent"><DatabaseZap className="h-4 w-4" aria-hidden />MHEI</span>
        <span className="h-px flex-1 bg-border" aria-hidden />
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{en ? "Choose a diagnostic lens" : "Оберіть діагностичний зріз"}</span>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2" role="tablist" aria-label={en ? "MHEI diagnostic lenses" : "Діагностичні зрізи MHEI"}>
        {lenses.map((item, index) => (
          <button
            key={item.title}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls="mhei-lens-panel"
            onClick={() => setActive(index)}
            className={`min-h-20 text-left rounded-lg border p-3 transition-colors ${active === index ? "border-accent bg-accent/10" : "border-border bg-background/30 hover:border-accent/45"}`}
          >
            <span className={`font-mono text-[10px] ${active === index ? "text-accent" : "text-muted-foreground"}`}>0{index + 1}</span>
            <span className="block font-display text-sm font-bold text-foreground leading-snug mt-2">{item.title}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          id="mhei-lens-panel"
          role="tabpanel"
          key={lens.title}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
          transition={{ duration: 0.18 }}
          className="mt-3 rounded-lg border border-border/70 bg-background/35 p-5 md:p-6 grid md:grid-cols-[auto_1fr] gap-4"
        >
          <ScanSearch className="h-6 w-6 text-accent shrink-0" aria-hidden />
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{en ? "Question before score" : "Питання перед балом"}</div>
            <h3 className="font-display text-lg md:text-xl font-bold text-foreground mt-2">{lens.question}</h3>
            <p className="text-sm text-secondary-foreground leading-relaxed mt-3"><strong className="text-foreground">{en ? "Evidence needed:" : "Потрібні докази:"}</strong> {lens.needed}</p>
            <div className="inline-flex mt-4 rounded-full border border-dashed border-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{en ? "Value not calculated" : "Значення не розраховано"}</div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default MheiExplorer;
