import { ArrowDownRight, ArrowUpRight, Database, LockKeyhole, CircleHelp } from "lucide-react";
import { useT } from "@/i18n";
import VisualStory from "./VisualStory";
import FlowSteps from "./FlowSteps";

const sourceRows = [
  { name: "НСЗУ · відкриті дані", en: "NHSU · open data", purpose: "Державне покриття й пакети послуг", purposeEn: "Public coverage and service packages", access: "Відкрите джерело", accessEn: "Open source" },
  { name: "ЕСОЗ", en: "EHR system", purpose: "Клінічні записи та медичні події", purposeEn: "Clinical records and medical events", access: "Обмежений доступ", accessEn: "Restricted access" },
  { name: "KoBo", en: "KoBo", purpose: "Польові опитування гуманітарних програм", purposeEn: "Humanitarian field surveys", access: "Окреме підключення", accessEn: "Separate connection" },
  { name: "ActivityInfo", en: "ActivityInfo", purpose: "Звітність гуманітарних партнерів", purposeEn: "Humanitarian partner reporting", access: "Окреме підключення", accessEn: "Separate connection" },
  { name: "UN OCHA FTS", en: "UN OCHA FTS", purpose: "Фінансові потоки гуманітарного реагування", purposeEn: "Humanitarian funding flows", access: "Відкрите джерело", accessEn: "Open source" },
  { name: "HDX", en: "HDX", purpose: "Датовані гуманітарні набори даних", purposeEn: "Dated humanitarian datasets", access: "Відкрите джерело", accessEn: "Open source" },
  { name: "ВООЗ / Світовий банк", en: "WHO / World Bank", purpose: "Методологія потреби, DALY і програмного ефекту", purposeEn: "Need, DALY and programme-effect methods", access: "Публічні публікації", accessEn: "Public publications" },
  { name: "Helsi", en: "Helsi", purpose: "Медична інформаційна система", purposeEn: "Medical information system", access: "Партнерська угода", accessEn: "Partner agreement" },
  { name: "Київстар", en: "Kyivstar", purpose: "Агреговані корпоративні сценарії", purposeEn: "Aggregated corporate scenarios", access: "Партнерська угода", accessEn: "Partner agreement" },
  { name: "FEEL Again · реєстр", en: "FEEL Again · registry", purpose: "Знеособлені події, верифікація й результати", purposeEn: "De-identified events, verification and outcomes", access: "Проєктний контур", accessEn: "Project environment" },
];

const DataStory = () => {
  const { lang } = useT();
  const en = lang === "en";
  const evidence = {
    source: en ? "WHO baseline and Feel Again dashboard feed; static project copy" : "Базовий рядок WHO та стрічка дашборду Feel Again; статична копія проєкту",
    method: en ? "Need compared with the modelled coverage rate on one percentage scale" : "Потреба зіставлена з модельним рівнем покриття на одній відсотковій шкалі",
    confidence: "model" as const,
  };

  return (
    <>
      <VisualStory
        id="gap"
        eyebrow={en ? "01 · Diagnosis" : "01 · Діагностика"}
        title={en ? "The need is larger than verified coverage" : "Потреба більша за підтверджене покриття"}
        takeaway={en ? "Decision: close the coverage gap, not merely count activities." : "Для рішення: закривати розрив покриття, а не лише рахувати активності."}
        decision={en ? "The 38% coverage rate is a programme assumption, not an observed national statistic." : "38% покриття — припущення програми, а не спостережувана національна статистика."}
        kind="horizontal-bars"
        evidence={evidence}
        details={en ? "Read both bars on the same 0–100% scale. The absolute need (3.9 million people) and the coverage rate describe different units and are therefore not subtracted from one another." : "Обидві смуги читайте на одній шкалі 0–100%. Абсолютна потреба (3,9 млн осіб) і рівень покриття мають різні одиниці, тому їх не віднімають одне від одного."}
      >
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-6 items-center">
          <div>
            <div className="font-mono text-4xl md:text-5xl text-[hsl(var(--coral))]">{en ? "3.9M" : "3,9 млн"}</div>
            <div className="font-display font-bold text-foreground mt-2">{en ? "people with a specialised-support need" : "людей потребують спеціалізованої допомоги"}</div>
            <div className="text-xs text-muted-foreground mt-2">{en ? "WHO 2024 baseline · static value" : "Базовий рядок WHO 2024 · статичне значення"}</div>
          </div>
          <div className="space-y-5" role="img" aria-label={en ? "Modelled coverage 38 percent, gap 62 percent" : "Модельне покриття 38 відсотків, розрив 62 відсотки"}>
            {[
              { label: en ? "Modelled coverage" : "Модельне покриття", value: 38, cls: "bg-accent" },
              { label: en ? "Uncovered share" : "Незакрита частина", value: 62, cls: "bg-[hsl(var(--coral))]" },
            ].map((row) => (
              <div key={row.label}>
                <div className="flex justify-between gap-4 text-sm mb-2"><span className="text-secondary-foreground">{row.label}</span><strong className="font-mono text-foreground">{row.value}%</strong></div>
                <div className="h-3 rounded-full bg-muted overflow-hidden"><div className={`h-full rounded-full ${row.cls}`} style={{ width: `${row.value}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </VisualStory>

      <VisualStory
        id="cost"
        eyebrow={en ? "02 · Cost of inaction" : "02 · Ціна бездіяльності"}
        title={en ? "Delay moves cost into other budgets" : "Затримка переносить вартість в інші бюджети"}
        takeaway={en ? "Decision: measure completed recovery and return to functioning, not the number of referrals." : "Для рішення: вимірювати завершене відновлення й повернення до функціонування, а не кількість направлень."}
        kind="flow"
        evidence={{ source: en ? "Feel Again programme logic" : "Програмна логіка Feel Again", method: en ? "Causal hypothesis; each link requires its own observed indicator" : "Причинна гіпотеза; кожна ланка потребує власного спостережуваного показника", confidence: "model" }}
        details={en ? "This is a causal map, not proof that every person follows every branch. Economic attribution requires a separate method and a counterfactual." : "Це карта причинних зв’язків, а не доказ того, що кожна людина проходить усі гілки. Економічна атрибуція потребує окремої методології та контрольного сценарію."}
      >
        <FlowSteps compact steps={en ? [
          { title: "Need is unmet", text: "A person does not receive timely suitable support.", tone: "coral" },
          { title: "Symptoms persist", text: "Functioning, attendance and productivity may deteriorate.", tone: "coral" },
          { title: "Costs shift", text: "Health, family, employer and social budgets absorb the consequences.", tone: "gold" },
          { title: "Outcome is measurable", text: "Course completion, symptom change and return to work.", tone: "accent" },
        ] : [
          { title: "Потребу не закрито", text: "Людина не отримує вчасної відповідної допомоги.", tone: "coral" },
          { title: "Симптоми зберігаються", text: "Можуть погіршуватися функціонування, відвідування й продуктивність.", tone: "coral" },
          { title: "Витрати переміщуються", text: "Наслідки приймають бюджети охорони здоров’я, родини, роботодавця й соціального захисту.", tone: "gold" },
          { title: "Результат вимірюється", text: "Завершення курсу, зміна симптомів і повернення до праці.", tone: "accent" },
        ]} />
      </VisualStory>

      <VisualStory
        id="scenarios"
        eyebrow={en ? "03 · Scenarios" : "03 · Сценарії"}
        title={en ? "Compare decisions on one economic scale" : "Порівняння рішень на одній економічній шкалі"}
        takeaway={en ? "Decision: treat the fork as a planning range, not a forecast or guaranteed return." : "Для рішення: сприймати вилку як діапазон планування, а не прогноз чи гарантоване повернення."}
        kind="horizontal-bars"
        evidence={{ source: en ? "Content matrix, 22 August 2026" : "Матриця контенту, 22 серпня 2026", method: en ? "Two scenario estimates; shared maximum used only for bar lengths" : "Дві сценарні оцінки; спільний максимум використано лише для довжини смуг", confidence: "model" }}
        details={en ? "The values −$6.49bn and +$5.59bn come from the supplied content matrix. Their underlying formulas and base year are not included here, so no ROI or probability is calculated." : "Значення −6,49 та +5,59 млрд дол. наведені в наданій матриці контенту. Їхні формули й базовий рік тут відсутні, тому ROI та ймовірність не розраховуються."}
      >
        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-[hsl(var(--coral)/0.35)] p-5">
            <div className="flex items-center gap-2 text-[hsl(var(--coral))]"><ArrowDownRight className="h-5 w-5" /><span className="font-mono text-2xl">−$6,49B</span></div>
            <h3 className="font-display font-bold text-foreground mt-3">{en ? "Continued fragmentation" : "Продовження фрагментації"}</h3>
            <p className="text-sm text-secondary-foreground mt-1">{en ? "Scenario estimate of adverse economic effect." : "Сценарна оцінка несприятливого економічного ефекту."}</p>
            <div className="h-2 bg-muted rounded-full mt-4"><div className="h-full w-full bg-[hsl(var(--coral))] rounded-full" /></div>
          </div>
          <div className="rounded-lg border border-emerald/35 p-5">
            <div className="flex items-center gap-2 text-emerald"><ArrowUpRight className="h-5 w-5" /><span className="font-mono text-2xl">+$5,59B</span></div>
            <h3 className="font-display font-bold text-foreground mt-3">{en ? "Integration scenario" : "Сценарій інтеграції"}</h3>
            <p className="text-sm text-secondary-foreground mt-1">{en ? "Scenario estimate of potential economic effect." : "Сценарна оцінка потенційного економічного ефекту."}</p>
            <div className="h-2 bg-muted rounded-full mt-4"><div className="h-full bg-emerald rounded-full" style={{ width: "86%" }} /></div>
          </div>
        </div>
      </VisualStory>

      <VisualStory
        id="mhei"
        eyebrow={en ? "04 · MHEI" : "04 · MHEI"}
        title={en ? "One index, five questions" : "Один індекс — п’ять запитань"}
        takeaway={en ? "Decision: use the index to find a bottleneck; do not reduce it to a league table." : "Для рішення: використовувати індекс для пошуку вузького місця, а не лише для рейтингу."}
        kind="tree"
        evidence={{ source: en ? "MHEI v3 framework referenced in the supplied materials" : "Каркас MHEI v3, зазначений у наданих матеріалах", method: en ? "Five diagnostic lenses; weights and regional values are not supplied" : "П’ять діагностичних зрізів; ваги й регіональні значення не надані", confidence: "gap" }}
        details={en ? "A regional score cannot be calculated until denominators, dates, missing values, aggregation and sensitivity to weights are documented." : "Регіональний бал не можна обчислити, доки не задокументовано знаменники, дати, пропуски, агрегування та чутливість до ваг."}
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {(en ? ["Need and value", "Private practice", "Available and funded hours", "Veteran return", "Data comparability"] : ["Потреба й цінність", "Приватна практика", "Доступні й профінансовані години", "Повернення ветеранів", "Зіставність даних"]).map((label, index) => (
            <div key={label} className="rounded-lg border border-border/70 bg-background/35 p-4">
              <div className="font-mono text-xs text-accent mb-2">0{index + 1}</div>
              <div className="font-display text-sm font-bold text-foreground leading-snug">{label}</div>
              <div className="text-[11px] text-muted-foreground mt-3">{en ? "Value not calculated" : "Значення не розраховано"}</div>
            </div>
          ))}
        </div>
      </VisualStory>

      <VisualStory
        id="sources"
        eyebrow={en ? "05 · Evidence base" : "05 · Доказова база"}
        title={en ? "Ten sources, three different access questions" : "Десять джерел — три різні питання доступу"}
        takeaway={en ? "Decision: distinguish public evidence, restricted data and a live technical connection." : "Для рішення: розрізняти публічний доказ, обмежені дані та працююче технічне з’єднання."}
        kind="status-table"
        evidence={{ source: en ? "Source inventory in the supplied content matrix" : "Інвентар джерел із наданої матриці контенту", method: en ? "Access type shown separately from evidence status and channel health" : "Тип доступу показано окремо від доказового статусу та справності каналу", confidence: "gap" }}
        details={en ? "No source is marked LIVE: this build has not tested a fresh response, payload or update date. A restricted source is not an empty dataset." : "Жодне джерело не позначено LIVE: у цій версії не перевірялися свіжа відповідь, вміст або дата оновлення. Обмежене джерело не означає порожній набір даних."}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <caption className="sr-only">{en ? "Source access inventory; no live connection has been tested" : "Інвентар доступу до джерел; живе з’єднання не перевірялося"}</caption>
            <thead><tr className="border-b border-border text-[10px] uppercase tracking-[0.14em] text-muted-foreground font-mono"><th className="py-3 pr-4">{en ? "Source" : "Джерело"}</th><th className="py-3 pr-4">{en ? "What it can evidence" : "Що може підтвердити"}</th><th className="py-3 pr-4">{en ? "Access" : "Доступ"}</th><th className="py-3">{en ? "Channel" : "Канал"}</th></tr></thead>
            <tbody>{sourceRows.map((row) => (
              <tr key={row.name} className="border-b border-border/40 last:border-0">
                <th scope="row" className="py-3 pr-4 font-display text-foreground font-semibold">{en ? row.en : row.name}</th>
                <td className="py-3 pr-4 text-secondary-foreground">{en ? row.purposeEn : row.purpose}</td>
                <td className="py-3 pr-4"><span className="inline-flex items-center gap-1.5 text-xs text-foreground">{row.access.includes("Обмежений") || row.access.includes("угода") ? <LockKeyhole className="h-3.5 w-3.5 text-primary" /> : <Database className="h-3.5 w-3.5 text-accent" />}{en ? row.accessEn : row.access}</span></td>
                <td className="py-3"><span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"><CircleHelp className="h-3.5 w-3.5" />{en ? "Not tested" : "Не перевірено"}</span></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </VisualStory>
    </>
  );
};

export default DataStory;
