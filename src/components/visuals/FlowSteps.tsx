import { ArrowDown, ArrowRight } from "lucide-react";

export type FlowStep = {
  title: string;
  text: string;
  meta?: string;
  tone?: "accent" | "primary" | "gold" | "coral";
};

const tones = {
  accent: "border-accent/35 text-accent",
  primary: "border-primary/40 text-primary",
  gold: "border-[hsl(var(--gold)/0.4)] text-[hsl(var(--gold-bright))]",
  coral: "border-[hsl(var(--coral)/0.4)] text-[hsl(var(--coral))]",
};

const FlowSteps = ({ steps, compact = false }: { steps: FlowStep[]; compact?: boolean }) => (
  <ol className={`grid gap-2 ${compact ? "md:grid-cols-4" : "md:grid-cols-3"}`} aria-label="Послідовність">
    {steps.map((step, index) => (
      <li key={`${step.title}-${index}`} className="relative min-w-0">
        <div className={`h-full rounded-lg border bg-background/35 p-4 ${tones[step.tone ?? "accent"]}`}>
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="font-mono text-[10px] tracking-[0.16em]">{String(index + 1).padStart(2, "0")}</span>
            {step.meta && <span className="font-mono text-[10px] text-muted-foreground text-right">{step.meta}</span>}
          </div>
          <h3 className="font-display text-sm md:text-base font-bold text-foreground leading-snug">{step.title}</h3>
          <p className="text-xs md:text-sm text-secondary-foreground leading-relaxed mt-1.5">{step.text}</p>
        </div>
        {index < steps.length - 1 && (
          <>
            <ArrowDown className="md:hidden h-4 w-4 text-muted-foreground absolute -bottom-3 left-1/2 -translate-x-1/2 z-10 bg-card" aria-hidden />
            <ArrowRight className={`hidden ${compact ? "md:block" : "md:block"} h-4 w-4 text-muted-foreground absolute top-1/2 -right-3 z-10 bg-card`} aria-hidden />
          </>
        )}
      </li>
    ))}
  </ol>
);

export default FlowSteps;
