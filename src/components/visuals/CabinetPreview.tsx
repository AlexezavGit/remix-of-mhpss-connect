import { BarChart3, FileCheck2, Lightbulb } from "lucide-react";
import { useT } from "@/i18n";
import VisualStory from "./VisualStory";

export type CabinetPreviewProps = {
  question: string;
  questionEn: string;
  metrics: { ua: string; en: string; noteUa: string; noteEn: string }[];
  resultUa: string;
  resultEn: string;
  recommendationUa: string;
  recommendationEn: string;
};

const CabinetPreview = ({ question, questionEn, metrics, resultUa, resultEn, recommendationUa, recommendationEn }: CabinetPreviewProps) => {
  const { lang } = useT();
  const en = lang === "en";
  return (
    <VisualStory
      eyebrow={en ? "Your decision view" : "Ваше подання для рішення"}
      title={en ? questionEn : question}
      takeaway={en ? resultEn : resultUa}
      decision={en ? recommendationEn : recommendationUa}
      kind="status-table"
      evidence={{ source: en ? "Role-specific interface specification; no personal data loaded" : "Специфікація рольового інтерфейсу; персональні дані не завантажено", method: en ? "Preview of the questions and outputs available after access is enabled" : "Попередній перегляд питань і результатів, доступних після відкриття доступу", confidence: "gap" }}
      details={en ? "Empty states are intentional. A missing denominator, a zero observation and an unavailable source will be labelled as three different states in the working cabinet." : "Порожні стани тут навмисні. Відсутній знаменник, нульове спостереження та недоступне джерело в робочому кабінеті матимуть три різні підписи."}
    >
      <div className="grid md:grid-cols-3 gap-3">
        {metrics.map((metric, index) => {
          const Icon = [BarChart3, FileCheck2, Lightbulb][index] ?? BarChart3;
          const iconTone = index === 0 ? "text-accent" : index === 1 ? "text-primary" : "text-[hsl(var(--gold-bright))]";
          return (
            <div key={metric.en} className="rounded-lg border border-border/70 bg-background/35 p-5">
              <Icon className={`h-5 w-5 ${iconTone}`} />
              <h3 className="font-display font-bold text-foreground mt-3">{en ? metric.en : metric.ua}</h3>
              <p className="text-sm text-secondary-foreground mt-2">{en ? metric.noteEn : metric.noteUa}</p>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground mt-4">{en ? "No data connected" : "Дані не підключено"}</div>
            </div>
          );
        })}
      </div>
    </VisualStory>
  );
};

export default CabinetPreview;
