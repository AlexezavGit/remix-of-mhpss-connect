import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useT } from "@/i18n";

const SiteFooter = () => {
  const { lang } = useT();
  const en = lang === "en";
  const map = [
    { to: "/", ua: "Дані", en: "Data" },
    { to: "/solutions", ua: "Рішення", en: "Solutions" },
    { to: "/users", ua: "Користувачам", en: "Users" },
    { to: "/consortium", ua: "Партнерам", en: "Partners" },
    { to: "/demo", ua: "Демо", en: "Demo" },
  ];
  const docs = en ? [
    ["/docs/white-book", "White Book"], ["/docs/green-book", "Green Book"], ["/docs/analytical-report", "Analytical report"], ["/docs/narrative-report", "Narrative report"],
  ] : [
    ["/docs/white-book", "Біла книга"], ["/docs/green-book", "Зелена книга"], ["/docs/analytical-report", "Аналітичний звіт"], ["/docs/narrative-report", "Наративний звіт"],
  ];

  return (
    <footer className="py-10 md:py-12 bg-background border-t border-border">
      <div className="section-container">
        <div className="grid lg:grid-cols-[1.15fr_1fr_1fr] gap-8">
          <div>
            <div className="flex items-center gap-2 mb-2"><span className="w-2 h-2 rounded-full bg-primary" /><span className="font-display text-sm text-foreground font-bold">FEEL AGAIN</span></div>
            <p className="text-xs text-muted-foreground max-w-md">{en ? "Evidence, service infrastructure and accountable participation for MHPSS." : "Докази, сервісна інфраструктура та підзвітна участь для MHPSS."}</p>
            <a href="https://dashboard.feelagain.me" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline mt-4">{en ? "Analytical dashboard" : "Аналітичний дашборд"}<ArrowUpRight className="h-3.5 w-3.5" /></a>
          </div>
          <nav aria-label={en ? "Constellation mini-map" : "Мінімапа констеляції"}>
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground mb-3">{en ? "Constellation mini-map" : "Мінімапа констеляції"}</div>
            <div className="flex flex-wrap items-center gap-y-2">{map.map((item, index) => <span key={item.to} className="contents"><Link to={item.to} className="text-xs text-secondary-foreground hover:text-accent border border-border/60 rounded-full px-2.5 py-1.5">{en ? item.en : item.ua}</Link>{index < map.length - 1 && <span className="text-muted-foreground mx-1" aria-hidden>→</span>}</span>)}</div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-xs"><Link to="/methodology" className="text-accent hover:underline">{en ? "Methodology" : "Методологія"}</Link><Link to="/docs/api" className="text-secondary-foreground hover:text-foreground">API</Link></div>
          </nav>
          <nav aria-label={en ? "Books and reports" : "Книги та звіти"}>
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground mb-3">{en ? "Books and reports" : "Книги та звіти"}</div>
            <div className="grid grid-cols-2 gap-2">{docs.map(([to, label]) => <Link key={to} to={to} className="text-xs text-secondary-foreground hover:text-foreground">{label} →</Link>)}</div>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
