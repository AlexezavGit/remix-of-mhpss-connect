import { useState } from "react";
import { List } from "lucide-react";
import { usePageNavContext } from "@/context/PageNavContext";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

/**
 * SideRail — local in-page navigation.
 *
 * Desktop: a full-height glass rail on the left edge, the same material as
 * the top panel. Only its edge (--rail-edge) stays on screen; on hover or
 * focus the whole list slides out at once.
 * Mobile: a "Зміст" button opens the same list in a left drawer.
 */
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

const SideRail = () => {
  const { sections, activeId } = usePageNavContext();
  const [open, setOpen] = useState(false);
  if (sections.length === 0) return null;

  const activeIndex = Math.max(0, sections.findIndex((s) => s.id === activeId));
  const progress = sections.length > 1 ? activeIndex / (sections.length - 1) : 0;

  const list = (onPick?: () => void) => (
    <ol className="flex flex-col gap-1">
      {sections.map((s, i) => {
        const active = activeId === s.id;
        return (
          <li key={s.id}>
            <button
              onClick={() => { go(s.id); onPick?.(); }}
              className={`w-full text-left flex items-center gap-3 px-3 py-2 rounded-sm font-mono uppercase tracking-[0.18em] text-[11px] transition-colors border
                ${active
                  ? "text-[hsl(var(--gold-bright))] bg-[hsl(var(--gold-bright)/0.10)] border-[hsl(var(--gold-bright)/0.35)]"
                  : "text-foreground/65 hover:text-foreground border-transparent"}`}
            >
              <span className="text-foreground/35 w-5 shrink-0 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="whitespace-nowrap">{s.label}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      {/* Desktop rail — full height, glass, slides out as one surface */}
      <nav
        aria-label="Розділи сторінки"
        className="hidden md:flex group fixed left-0 top-0 bottom-0 z-40"
      >
        <div className="relative glass-surface h-full w-[var(--rail-edge)] border-r border-foreground/10 overflow-hidden transition-[width] duration-300 ease-out group-hover:w-[252px] group-focus-within:w-[252px]">
          {/* Full list, clipped by the rail width until hovered */}
          <div className="w-[252px] h-full pl-1.5 pr-3 pt-3 pb-2 flex flex-col">
            <div className="font-mono text-[9px] uppercase tracking-[0.28em] text-foreground/45 px-3 mb-2">
              Розділи
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">{list()}</div>
          </div>

          {/* Persistent edge: vertical label + position of the active section */}
          <div
            aria-hidden
            className="absolute inset-y-0 left-0 w-[var(--rail-edge)] flex flex-col items-center gap-2 py-3 pointer-events-none transition-opacity duration-200 group-hover:opacity-0 group-focus-within:opacity-0"
          >
            <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-foreground/45 [writing-mode:vertical-rl]">
              Розділи
            </span>
            <span className="relative w-px flex-1 bg-foreground/12">
              <span
                className="absolute left-1/2 -translate-x-1/2 w-[3px] h-6 rounded-full bg-[hsl(var(--gold-bright))]"
                style={{ top: `calc(${Math.round(progress * 100)}% - 12px)` }}
              />
            </span>
          </div>
        </div>
      </nav>

      {/* Mobile button + drawer */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Відкрити зміст сторінки"
        className="md:hidden fixed right-3 bottom-[calc(var(--rail-edge)_+_12px)] z-40 h-10 w-10 inline-flex items-center justify-center rounded-full glass-surface border border-foreground/15 text-foreground shadow-lg"
      >
        <List className="h-4 w-4" aria-hidden />
      </button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-[80vw] max-w-xs">
          <SheetHeader>
            <SheetTitle className="font-mono text-xs uppercase tracking-[0.28em]">Розділи сторінки</SheetTitle>
          </SheetHeader>
          <div className="mt-4">{list(() => setOpen(false))}</div>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default SideRail;
