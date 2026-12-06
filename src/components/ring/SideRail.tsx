import { useState } from "react";
import { List } from "lucide-react";
import { usePageNavContext } from "@/context/PageNavContext";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

/**
 * SideRail — local in-page navigation.
 * Desktop: hidden behind the left edge as a thin notched strip; slides out on hover/focus.
 * Mobile: a "Зміст" button opens the same list in a left drawer.
 */
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

const SideRail = () => {
  const { sections, activeId } = usePageNavContext();
  const [open, setOpen] = useState(false);
  if (sections.length === 0) return null;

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
              <span className="text-foreground/35 w-5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <span className="whitespace-nowrap">{s.label}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      {/* Desktop rail */}
      <nav
        aria-label="Розділи сторінки"
        className="hidden md:flex group fixed left-0 top-1/2 -translate-y-1/2 z-40 items-center"
      >
        <div className="-translate-x-[calc(100%-4px)] group-hover:translate-x-0 group-focus-within:translate-x-0 transition-transform duration-300 ease-out bg-background/90 backdrop-blur-md border border-l-0 border-foreground/10 rounded-r-md py-3 pl-2 pr-3 shadow-lg">
          <div className="font-mono text-[9px] uppercase tracking-[0.28em] text-foreground/45 px-3 mb-2">Розділи</div>
          {list()}
        </div>
        {/* Notched handle visible while hidden */}
        <div aria-hidden className="absolute left-0 flex flex-col gap-[7px] py-2 pl-1 group-hover:opacity-0 transition-opacity">
          {sections.map((s) => (
            <span
              key={s.id}
              className={`block h-px ${activeId === s.id ? "w-5 bg-[hsl(var(--gold-bright))]" : "w-3 bg-foreground/40"}`}
            />
          ))}
        </div>
      </nav>

      {/* Mobile button + drawer */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Відкрити зміст сторінки"
        className="md:hidden fixed right-3 bottom-4 z-40 h-10 w-10 inline-flex items-center justify-center rounded-full bg-background/90 backdrop-blur-md border border-foreground/15 text-foreground shadow-lg"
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
