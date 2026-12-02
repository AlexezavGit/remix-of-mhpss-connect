type Props = { source: string; method: string; confidence: string };

const EvidenceNote = ({ source, method, confidence }: Props) => (
  <div className="mt-5 pt-4 border-t border-border/60 grid gap-1 text-[11px] leading-relaxed text-muted-foreground">
    <span><strong className="text-foreground/80">Джерело:</strong> {source}</span>
    <span><strong className="text-foreground/80">Метод:</strong> {method}</span>
    <span><strong className="text-foreground/80">Впевненість:</strong> {confidence}</span>
  </div>
);

export default EvidenceNote;
