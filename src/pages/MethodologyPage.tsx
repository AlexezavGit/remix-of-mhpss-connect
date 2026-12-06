import { motion } from "framer-motion";
import { CheckCircle2, CircleOff, Eye, MousePointer2 } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import VisualStory from "@/components/visuals/VisualStory";
import FlowSteps from "@/components/visuals/FlowSteps";
import { usePageSections } from "@/context/PageNavContext";
import { useT } from "@/i18n";

const MethodologyPage = () => {
  const { lang } = useT();
  const en = lang === "en";
  usePageSections([
    { id: "method", label: en ? "Algorithm" : "Алгоритм" },
    { id: "rules", label: en ? "Selection rules" : "Правила вибору" },
    { id: "gates", label: en ? "Quality gates" : "Межі якості" },
  ]);

  const rules = en ? [
    ["One current status", "Metric + context", "A number alone is not a trend."],
    ["Several statuses or sources", "Status table", "Type, access and freshness remain separate."],
    ["Categories on one scale", "Horizontal bars", "Labels stay readable and values are comparable."],
    ["Two or more time periods", "Line chart", "Time, not category order, drives the line."],
    ["Parts of 100%", "100-unit grid or stacked bar", "Use cells for general readers; keep the whole and units explicit."],
    ["Negative and positive scenarios", "Diverging bars", "A shared zero line preserves direction and magnitude."],
    ["Actors and handoffs", "Sequence diagram", "Shows who acts, when and what passes next."],
    ["Cause and effect", "Flow", "Each arrow remains a hypothesis until evidenced."],
    ["Two numeric decision axes", "Two-axis matrix", "Useful for impact versus feasibility."],
    ["Place as a ranking only", "Ranked bars", "A map adds nothing when geometry is irrelevant."],
    ["Missing or incomparable data", "Data gap", "Never plot absence as zero or invent a trend."],
  ] : [
    ["Один поточний стан", "Показник із контекстом", "Саме число ще не є трендом."],
    ["Кілька статусів або джерел", "Таблиця станів", "Тип, доступ і свіжість залишаються окремими."],
    ["Категорії на одній шкалі", "Горизонтальні смуги", "Підписи читабельні, значення зіставні."],
    ["Два або більше періоди", "Лінійний графік", "Лінію визначає час, а не порядок категорій."],
    ["Частини 100%", "Сітка зі 100 одиниць або складена смуга", "Клітинки зрозумілі широкій аудиторії; ціле й одиниці мають бути явними."],
    ["Від’ємні й додатні сценарії", "Смуги навколо нуля", "Спільна нульова лінія зберігає напрямок і величину."],
    ["Ролі та передача дій", "Секвенційна схема", "Показує хто, коли і що передає далі."],
    ["Причина й наслідок", "Ланцюг", "Кожна стрілка лишається гіпотезою до доказу."],
    ["Дві числові осі рішення", "Матриця двох оцінок", "Доречно для впливу та здійсненності."],
    ["Місце лише як категорія", "Ранжовані смуги", "Карта нічого не додає, якщо геометрія неважлива."],
    ["Пропуски чи незіставність", "Прогалина даних", "Відсутність не зображуємо нулем і не вигадуємо тренд."],
  ];

  return (
    <div className="min-h-screen">
      <section className="pt-14 md:pt-20 pb-8">
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="tag-gold mb-3">{en ? "Methodology · permanent reference" : "Методологія · постійне посилання"}</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold mt-4 mb-5 tracking-tight text-foreground">{en ? "The decision determines the visual" : "Рішення визначає візуалізацію"}</h1>
            <p className="text-lg text-secondary-foreground leading-relaxed">{en ? "The same rules govern every content block: data structure first, user decision second, decoration last." : "Єдині правила для кожного змістового блоку: спочатку структура даних, потім рішення користувача, декорація — востаннє."}</p>
          </motion.div>
        </div>
      </section>

      <VisualStory
        id="method"
        eyebrow={en ? "01 · Selection algorithm" : "01 · Алгоритм вибору"}
        title={en ? "Five gates before anything is drawn" : "П’ять перевірок перед будь-яким малюнком"}
        takeaway={en ? "If the data cannot support the decision, the correct visual is an honest gap." : "Якщо дані не підтримують рішення, правильна візуалізація — чесна прогалина."}
        kind="flow"
        evidence={{ source: en ? "Project visualization-selection rules and automated unit tests" : "Проєктні правила вибору візуалізацій та автоматичні модульні тести", method: en ? "Deterministic rules with data-sufficiency and comparability gates" : "Детерміновані правила з перевіркою достатності та зіставності даних", confidence: "verified" }}
        details={en ? "The same rules are implemented in src/lib/visualization-rules.ts. Tests cover sequences, causal flows, prioritisation, trends, composition, geography and missing data." : "Ті самі правила реалізовано в src/lib/visualization-rules.ts. Тести охоплюють послідовності, причинні ланцюги, пріоритизацію, тренди, склад, географію та пропуски."}
      >
        <FlowSteps steps={en ? [
          { title: "Decision", text: "What should the reader understand or do?", tone: "gold" },
          { title: "Data", text: "Units, categories, time, actors, completeness.", tone: "accent" },
          { title: "Gate", text: "Stop if values are missing or incomparable.", tone: "coral" },
        ] : [
          { title: "Рішення", text: "Що читач має зрозуміти або зробити?", tone: "gold" },
          { title: "Дані", text: "Одиниці, категорії, час, ролі, повнота.", tone: "accent" },
          { title: "Межа", text: "Стоп, якщо значення пропущені чи незіставні.", tone: "coral" },
        ]} />
        <div className="grid md:grid-cols-2 gap-3 mt-3">
          <div className="rounded-lg border border-border/70 p-4"><strong className="font-display text-foreground">04 · {en ? "Form" : "Форма"}</strong><p className="text-sm text-secondary-foreground mt-1">{en ? "Choose the simplest form that preserves the relationship." : "Обрати найпростішу форму, що зберігає взаємозв’язок."}</p></div>
          <div className="rounded-lg border border-border/70 p-4"><strong className="font-display text-foreground">05 · {en ? "Reading" : "Читання"}</strong><p className="text-sm text-secondary-foreground mt-1">{en ? "Lead with the takeaway; reveal expert detail on demand." : "Спершу висновок; деталі для фахівця — за запитом."}</p></div>
        </div>
      </VisualStory>

      <VisualStory
        id="rules"
        eyebrow={en ? "02 · Rule set" : "02 · Набір правил"}
        title={en ? "Match the question to the simplest useful form" : "Питання — найпростішій корисній формі"}
        takeaway={en ? "A standalone number stays a labelled metric. A visual is justified only when it shortens reading or explains a relationship better than text." : "Окреме число залишається підписаним показником. Візуалізація виправдана лише тоді, коли скорочує читання або краще за текст пояснює взаємозв’язок."}
        kind="status-table"
        evidence={{ source: en ? "Canonical project rules" : "Канонічні проєктні правила", method: en ? "Goal and data-shape mapping with anti-patterns" : "Відповідність мети й структури даних із застереженнями", confidence: "verified" }}
      >
        <div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead><tr className="border-b border-border font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"><th className="py-3 pr-4">{en ? "Input / goal" : "Вхід / мета"}</th><th className="py-3 pr-4">{en ? "Best default" : "Найкращий вибір"}</th><th className="py-3">{en ? "Reason" : "Чому"}</th></tr></thead><tbody>{rules.map((rule) => <tr key={rule[0]} className="border-b border-border/40 last:border-0"><th scope="row" className="py-3 pr-4 text-foreground font-display">{rule[0]}</th><td className="py-3 pr-4 text-accent">{rule[1]}</td><td className="py-3 text-secondary-foreground">{rule[2]}</td></tr>)}</tbody></table></div>
      </VisualStory>

      <VisualStory
        id="gates"
        eyebrow={en ? "03 · Reading and quality" : "03 · Читання та якість"}
        title={en ? "Two reading layers, one evidence standard" : "Два рівні читання — один доказовий стандарт"}
        takeaway={en ? "Decision-makers get the conclusion first; specialists can inspect the method without forcing everyone through technical prose." : "Той, хто приймає рішення, одразу бачить висновок; фахівець може відкрити метод, не змушуючи всіх читати технічний текст."}
        kind="metric"
        evidence={{ source: en ? "Evidence Mode and accessibility requirements" : "Режим доказовості та вимоги доступності", method: en ? "Mandatory source, method, confidence and text alternative" : "Обов’язкові джерело, метод, впевненість і текстова альтернатива", confidence: "verified" }}
      >
        <div className="grid md:grid-cols-3 gap-3">
          {[
            { icon: Eye, title: en ? "Executive layer" : "Рівень рішення", text: en ? "One takeaway, one comparison, one recommended next question." : "Один висновок, одне порівняння, одне наступне питання." },
            { icon: MousePointer2, title: en ? "Expert layer" : "Рівень фахівця", text: en ? "Definitions, denominators, periods, formulas and source status on demand." : "Визначення, знаменники, періоди, формули й статус джерела за запитом." },
            { icon: CheckCircle2, title: en ? "Access for all" : "Доступність", text: en ? "Keyboard controls, readable mobile reflow and text equivalents for charts." : "Керування з клавіатури, читабельний мобільний формат і текстові еквіваленти." },
          ].map((item) => <div key={item.title} className="rounded-lg border border-border/70 p-5"><item.icon className="h-5 w-5 text-accent" /><h3 className="font-display font-bold text-foreground mt-3">{item.title}</h3><p className="text-sm text-secondary-foreground mt-2">{item.text}</p></div>)}
        </div>
        <div className="mt-4 rounded-lg border border-[hsl(var(--coral)/0.35)] p-4 flex gap-3"><CircleOff className="h-5 w-5 text-[hsl(var(--coral))] shrink-0" /><p className="text-sm text-secondary-foreground"><strong className="text-foreground">{en ? "Do not visualise:" : "Не візуалізуємо:"}</strong> {en ? "missing values as zero, projections as observations, technical uptime as evidence quality, or session counts as GDP impact." : "пропуски як нуль, прогноз як спостереження, справність каналу як якість доказу або кількість сеансів як вплив на ВВП."}</p></div>
      </VisualStory>
      <SiteFooter />
    </div>
  );
};

export default MethodologyPage;
