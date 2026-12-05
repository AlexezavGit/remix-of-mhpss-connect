import { useLocation } from "react-router-dom";
import { contextNumbers, shortCaption } from "./metrics";

/** Page-level metrics strip: values with short captions underneath. */
const PageMetrics = () => {
  const { pathname } = useLocation();
  const items = contextNumbers(pathname);
  if (!items.length) return null;
  return (
    <section
      aria-label="Ключові показники"
      className="sticky z-40 bg-background/90 backdrop-blur-md transition-[top] duration-300"
      style={{ top: "var(--metrics-top, 0px)" }}
    >
      <div className="section-container pt-2 pb-1">
      <div className="grid grid-cols-3 md:grid-cols-5 gap-x-3 gap-y-4 border-y border-foreground/10 py-3">
        {items.map((n, i) => {
          return (
            <div key={n.label + i} title={[n.label, n.hint, n.source].filter(Boolean).join(" · ")} className={`min-w-0 ${i > 0 ? "md:border-l md:border-foreground/10 md:pl-4" : ""}`}>
              <div className="flex items-center gap-1.5">
                {n.value === "—" && <span className="w-2 h-2 rounded-full border border-foreground/30" aria-hidden />}
                <span className="font-mono font-bold text-[15px] md:text-[18px] leading-none text-foreground whitespace-nowrap">{n.value.replace("/рік", "")}</span>
              </div>
              <div className="mt-1 font-mono text-[9px] md:text-[10px] uppercase tracking-[0.16em] text-foreground/55 truncate" title={n.label}>
                {shortCaption(n.label)}
              </div>
              {n.hint === "Дані не підключено" && <div className="mt-0.5 text-[9px] text-muted-foreground">немає даних</div>}
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
};

export default PageMetrics;
