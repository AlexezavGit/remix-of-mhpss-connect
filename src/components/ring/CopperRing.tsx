import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useT } from "@/i18n";
import { LanguageToggle, ThemeToggle } from "@/components/Toggles";
import { useTheme } from "@/theme/ThemeProvider";
import logoLight from "@/assets/logos/feel-again-light.svg";
import logoDark from "@/assets/logos/feel-again-dark.svg";
import QuickLogin from "./QuickLogin";
import CylinderDial from "./CylinderDial";
import TickScale from "./TickScale";

/**
 * CopperRing — three-row navigation rail.
 *
 *   Row 1 · Global resource navigation (5 links + logo + toggles)
 *   Row 2 · Local in-page navigation (registered via usePageSections)
 *   Row 3 · Contextual number ticker (mini-bars · value · arrow · caption)
 */

type MenuId = "insights" | "solutions" | "login" | "demo" | "consortium";
interface MenuItem {
  id: MenuId;
  label: { ua: string; en: string };
  to?: string;
  href?: string;
}

const MENU: MenuItem[] = [
  { id: "insights",   label: { ua: "Дані та Інсайти", en: "Data & Insights" }, href: "https://dashboard.feelagain.me" },
  { id: "solutions",  label: { ua: "Рішення",          en: "Solutions" },        to: "/solutions" },
  { id: "login",      label: { ua: "Користувачам",     en: "For users" },        to: "/users" },
  { id: "consortium", label: { ua: "Партнерам",        en: "Partners" },         to: "/consortium" },
  { id: "demo",       label: { ua: "Демо",             en: "Demo" },             to: "/demo" },
];

const CopperRing = () => {
  const { t, lang } = useT();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastY.current;
      if (y < 40) setHidden(false);
      else if (dy > 8) setHidden(true);
      else if (dy < -8) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const apply = () => document.documentElement.style.setProperty("--metrics-top", hidden ? "0px" : `${el.offsetHeight}px`);
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, [hidden]);

  const openMenu = (m: MenuItem) => {
    if (m.href) {
      window.open(m.href, "_blank", "noopener,noreferrer");
      return;
    }
    if (m.to) navigate(m.to);
  };

  return (
    <motion.nav
      ref={navRef}
      aria-label={t("ring.aria")}
      className="fixed top-0 left-0 right-0 z-50 select-none pointer-events-none"
      initial={false}
      animate={{ y: hidden ? -200 : 0 }}
      transition={{ type: "tween", duration: 0.32, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <div className="absolute inset-0 pointer-events-none horizon-wash bg-background/70 backdrop-blur-md border-b border-foreground/5" />

      {/* Full-bleed drum: it spans the whole screen edge to edge, so items
          slide out past the viewport instead of stopping at a column edge. */}
      <div className="absolute inset-x-0 top-[38px] md:top-0 h-[44px] md:h-[40px] z-0 pointer-events-none">
        <div className="pointer-events-auto">
          <CylinderDial
            items={MENU.map((m) => ({ id: m.id, label: m.label[lang] }))}
            activeIndex={MENU.findIndex((m) => m.to && pathname.startsWith(m.to))}
            onSelect={(i, tapped) => { if (tapped || !MENU[i].href) openMenu(MENU[i]); }}
          />
        </div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 pt-1.5 pb-1.5 pointer-events-none">
        <div className="flex items-center justify-between gap-x-4 h-[34px] md:h-[40px]">
          <Link to="/" className="pointer-events-auto flex items-center gap-2 group shrink-0 h-[34px]">
            <img
              src={theme === "light" ? logoDark : logoLight}
              alt="Feel Again"
              className="h-6 md:h-7 w-auto opacity-95 group-hover:opacity-100 transition-opacity"
            />
            <span className="hidden lg:inline font-mono text-[10px] tracking-[0.28em] uppercase text-foreground/55">
              MHPSS · Інфраструктура
            </span>
          </Link>

          <div className="pointer-events-auto flex items-center gap-1 shrink-0 h-[34px]">
            <QuickLogin />
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>

        {/* Space reserved for the drum row on narrow screens */}
        <div className="h-[44px] md:hidden" aria-hidden />

        {/* Notched ruler — unified separator */}
        <TickScale className="mt-0.5" />


      </div>
    </motion.nav>
  );
};

export default CopperRing;
