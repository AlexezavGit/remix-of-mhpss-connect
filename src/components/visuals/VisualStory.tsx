import { ReactNode, useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useT } from "@/i18n";
import type { VisualizationKind } from "@/lib/visualization-rules";
import { VISUALIZATION_LABELS } from "@/lib/visualization-rules";

export type Evidence = {
  source: string;
  method: string;
  confidence: "verified" | "model" | "gap";
};

type Props = {
  id?: string;
  eyebrow: string;
  title: string;
  takeaway: string;
  decision?: string;
  kind: VisualizationKind;
  evidence: Evidence;
  children: ReactNode;
  details?: ReactNode;
  className?: string;
};

const confidenceCopy = {
  verified: { ua: "Підтверджене джерело", en: "Verified source" },
  model: { ua: "Сценарна оцінка", en: "Scenario estimate" },
  gap: { ua: "Потребує перевірки", en: "Needs verification" },
};

/** Shared two-layer reading pattern: decision first, professional detail on demand. */
const VisualStory = ({
  id,
  eyebrow,
  title,
  takeaway,
  decision,
  kind,
  evidence,
  children,
  details,
  className = "",
}: Props) => {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const { lang } = useT();
  const reduceMotion = useReducedMotion();
  const en = lang === "en";
  const confidence = confidenceCopy[evidence.confidence][lang];

  return (
    <section id={id} className={`py-12 md:py-16 scroll-mt-40 ${className}`}>
      <div className="section-container">
        <div className="max-w-3xl mb-6 md:mb-8">
          <span className="tag-gold mb-3">{eyebrow}</span>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mt-4">
            {VISUALIZATION_LABELS[kind][lang]}
          </div>
          <h2 className="text-2xl md:text-4xl font-display font-bold mt-2 mb-3 text-foreground tracking-tight">
            {title}
          </h2>
          <p className="text-base md:text-lg text-foreground leading-relaxed font-medium">{takeaway}</p>
          {decision && <p className="text-sm text-secondary-foreground leading-relaxed mt-2">{decision}</p>}
        </div>

        <motion.figure
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4 }}
          className="card-elevated p-4 sm:p-5 md:p-7 min-w-0 overflow-hidden"
        >
          <div className="min-w-0">{children}</div>
          <figcaption className="mt-5 pt-4 border-t border-border/60 grid gap-1 text-[11px] leading-relaxed text-muted-foreground">
            <span><strong className="text-foreground/80">{en ? "Source" : "Джерело"}:</strong> {evidence.source}</span>
            <span><strong className="text-foreground/80">{en ? "Method" : "Метод"}:</strong> {evidence.method}</span>
            <span><strong className="text-foreground/80">{en ? "Confidence" : "Впевненість"}:</strong> {confidence}</span>
          </figcaption>
        </motion.figure>

        {details && (
          <div className="mt-3">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={detailsId}
              onClick={() => setOpen((value) => !value)}
              className="inline-flex items-center gap-2 min-h-11 text-xs font-mono uppercase tracking-[0.14em] text-accent hover:text-foreground transition-colors"
            >
              {open ? (en ? "Hide expert detail" : "Сховати деталі") : (en ? "Expert detail" : "Деталі для фахівця")}
              <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {open && <div id={detailsId} className="card-elevated p-5 text-sm text-secondary-foreground leading-relaxed">{details}</div>}
          </div>
        )}
      </div>
    </section>
  );
};

export default VisualStory;
