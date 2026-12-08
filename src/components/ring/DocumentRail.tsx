import { Link } from "react-router-dom";
import { useT } from "@/i18n";

/**
 * DocumentRail — always-visible bottom rail.
 *
 * Carries the analytical dashboard and the four canonical documents in
 * reading order (white → green → analytical → narrative). Its height equals
 * the persistent edge of the left rail (--rail-edge) and it uses the same
 * glass material as the top panel.
 */
const DOCS = [
  { to: "/docs/white-book",        ua: "Біла книга",        en: "White Book",       sUa: "Біла",    sEn: "White" },
  { to: "/docs/green-book",        ua: "Зелена книга",      en: "Green Book",       sUa: "Зелена",  sEn: "Green" },
  { to: "/docs/analytical-report", ua: "Аналітичний звіт",  en: "Analytical report", sUa: "Аналіт.", sEn: "Analyt." },
  { to: "/docs/narrative-report",  ua: "Наративний звіт",   en: "Narrative report",  sUa: "Нарат.",  sEn: "Narrat." },
];

const DocumentRail = () => {
  const { lang } = useT();
  const en = lang === "en";

  return (
    <nav
      aria-label={en ? "Documents and dashboard" : "Документи та дашборд"}
      className="fixed bottom-0 left-0 right-0 z-50 select-none"
    >
      <div className="glass-surface h-[var(--rail-edge)] border-t border-foreground/10">
        <div className="h-full max-w-[1440px] mx-auto px-2 sm:px-4 flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
          <a
            href="https://dashboard.feelagain.me"
            target="_blank"
            rel="noopener noreferrer"
            title={en ? "Analytical dashboard" : "Аналітичний дашборд"}
            className="shrink-0 inline-flex items-center gap-1 h-[22px] px-2 rounded-sm border border-[hsl(var(--gold-bright)/0.4)] bg-[hsl(var(--gold-bright)/0.10)] font-mono text-[9px] uppercase tracking-[0.14em] text-[hsl(var(--gold-bright))] whitespace-nowrap hover:bg-[hsl(var(--gold-bright)/0.18)]"
          >
            <span aria-hidden>↗</span>
            {en ? "Dashboard" : "Дашборд"}
          </a>

          <span aria-hidden className="shrink-0 w-px h-[16px] bg-foreground/15" />

          {DOCS.map((d, i) => (
            <span key={d.to} className="shrink-0 inline-flex items-center gap-1 sm:gap-1.5">
              <Link
                to={d.to}
                title={en ? d.en : d.ua}
                className="inline-flex items-center gap-1.5 h-[22px] px-1 sm:px-1.5 rounded-sm font-mono text-[9px] uppercase tracking-[0.14em] text-foreground/65 hover:text-foreground whitespace-nowrap"
              >
                <span aria-hidden className="hidden sm:inline text-foreground/35 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="hidden sm:inline">{en ? d.en : d.ua}</span>
                <span className="sm:hidden">{en ? d.sEn : d.sUa}</span>
              </Link>
              {i < DOCS.length - 1 && (
                <span aria-hidden className="font-mono text-[9px] text-foreground/25">→</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default DocumentRail;
