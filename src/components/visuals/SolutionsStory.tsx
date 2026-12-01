import { ArrowDown, ArrowRight, GitBranch, ShieldCheck } from "lucide-react";
import { useT } from "@/i18n";
import VisualStory from "./VisualStory";
import FlowSteps from "./FlowSteps";

const SolutionsStory = () => {
  const { lang } = useT();
  const en = lang === "en";

  const buses = en ? [
    { n: "01", title: "Interoperability", product: "Digital Bus", text: "Connects humanitarian and public systems without replacing them.", status: "Code exists; EHR access is conditional", tone: "border-accent/40 text-accent" },
    { n: "02", title: "Verification", product: "Humanitarian Scoring", text: "Turns a service event into evidence that can be independently checked.", status: "The 2.0% rate is not confirmed", tone: "border-emerald/40 text-emerald" },
    { n: "03", title: "Payment", product: "Trust Bridge", text: "Releases funds only after the agreed service and financial checks.", status: "Model; no live payment pilot", tone: "border-primary/40 text-primary" },
    { n: "04", title: "Blended finance", product: "MHEI · SIB", text: "Combines community, public, corporate and donor resources.", status: "Issuer and guarantee are proposed conditions", tone: "border-[hsl(var(--gold)/0.45)] text-[hsl(var(--gold-bright))]" },
  ] : [
    { n: "01", title: "Інтероперабельність", product: "Digital Bus", text: "З’єднує гуманітарні й державні системи, не замінюючи їх.", status: "Код є; доступ до ЕСОЗ має умови", tone: "border-accent/40 text-accent" },
    { n: "02", title: "Верифікація", product: "Humanitarian Scoring", text: "Перетворює подію послуги на доказ, який можна незалежно перевірити.", status: "Ставка 2,0% не підтверджена", tone: "border-emerald/40 text-emerald" },
    { n: "03", title: "Платіж", product: "Trust Bridge", text: "Вивільняє кошти лише після погоджених перевірок послуги й фінансів.", status: "Модель; живого платіжного пілоту немає", tone: "border-primary/40 text-primary" },
    { n: "04", title: "Змішане фінансування", product: "MHEI · SIB", text: "Поєднує ресурси громади, держави, бізнесу й донорів.", status: "Емітент і гарантія — запропоновані умови", tone: "border-[hsl(var(--gold)/0.45)] text-[hsl(var(--gold-bright))]" },
  ];

  return (
    <>
      <VisualStory
        id="buses"
        eyebrow={en ? "01 · Operating model" : "01 · Операційна модель"}
        title={en ? "Four buses turn an event into an outcome" : "Чотири шини перетворюють подію на результат"}
        takeaway={en ? "Decision: fund the connected chain; a standalone app or payment rail does not close the loop." : "Для рішення: підтримувати з’єднаний ланцюг; окремий застосунок чи платіжна рейка не замикають цикл."}
        kind="flow"
        evidence={{ source: en ? "Content matrix §1, 22 August 2026" : "Матриця контенту, розділ 1, 22 серпня 2026", method: en ? "Functional decomposition of the programme into four connected buses" : "Функціональний розподіл програми на чотири з’єднані шини", confidence: "model" }}
        details={en ? "Commercial parameters are separated from readiness. MEAL/TPM SaaS €400–1,800/month, verification 2.0%, platform fee 7%→3%, and SIB 4.5%+3.5% are model parameters from the matrix, not verified live revenue." : "Комерційні параметри відокремлено від готовності. MEAL/TPM SaaS €400–1800 на місяць, верифікація 2,0%, платформна ставка 7%→3% і SIB 4,5%+3,5% — параметри моделі з матриці, а не підтверджений живий дохід."}
      >
        <ol className="grid md:grid-cols-2 xl:grid-cols-4 gap-3">
          {buses.map((bus, index) => (
            <li key={bus.n} className="relative">
              <div className={`h-full rounded-lg border bg-background/35 p-5 ${bus.tone}`}>
                <div className="flex items-center justify-between gap-3"><span className="font-mono text-xs">{bus.n}</span><span className="font-mono text-[10px] text-muted-foreground text-right">{bus.product}</span></div>
                <h3 className="font-display text-lg font-bold text-foreground mt-4">{bus.title}</h3>
                <p className="text-sm text-secondary-foreground leading-relaxed mt-2">{bus.text}</p>
                <p className="text-[11px] leading-relaxed text-muted-foreground border-t border-border/50 mt-4 pt-3">{bus.status}</p>
              </div>
              {index < buses.length - 1 && <ArrowRight className="hidden xl:block absolute top-1/2 -right-2.5 h-4 w-4 text-muted-foreground bg-card z-10" aria-hidden />}
            </li>
          ))}
        </ol>
        <div className="mt-4 rounded-lg border border-dashed border-accent/40 bg-accent/5 p-4 flex gap-3 items-start">
          <GitBranch className="h-5 w-5 text-accent shrink-0 mt-0.5" aria-hidden />
          <div><strong className="font-display text-foreground">Train-for-Care</strong><p className="text-sm text-secondary-foreground mt-1">{en ? "The cross-cutting line supplies all four buses with trained providers, verified competence, payees and corporate demand." : "Наскрізна лінія постачає всі чотири шини навченими фахівцями, перевіреною компетентністю, отримувачами платежів і корпоративним попитом."}</p></div>
        </div>
      </VisualStory>

      <VisualStory
        id="waterfall"
        eyebrow={en ? "02 · Resource mobilisation" : "02 · Мобілізація ресурсів"}
        title={en ? "Reverse waterfall: evidence grows before capital" : "Зворотний водоспад: доказ зростає раніше за капітал"}
        takeaway={en ? "Decision: each contribution validates need and reduces uncertainty for the next funder; it does not remove independent due diligence." : "Для рішення: кожен внесок підтверджує потребу й зменшує невизначеність для наступного джерела, але не скасовує незалежної перевірки."}
        kind="flow"
        evidence={{ source: en ? "Content matrix and Feel Again funding model" : "Матриця контенту та фінансова модель Feel Again", method: en ? "Sequence of contributions and risk signals; no funding amount implied" : "Послідовність внесків і сигналів про ризик; обсяги фінансування не припускаються", confidence: "model" }}
        details={en ? "A previous contribution is a signal, never an obligation for a donor to continue funding. Payment for an accepted service is separate from the final clinical outcome." : "Попередній внесок є сигналом, а не зобов’язанням донора продовжувати фінансування. Оплата прийнятої послуги відокремлена від фінального клінічного результату."}
      >
        <FlowSteps compact steps={en ? [
          { title: "Person and community", text: "A feasible contribution confirms local need and consent.", meta: "Need", tone: "accent" },
          { title: "Business and local funds", text: "Co-funding tests support beyond the first circle.", meta: "Validation", tone: "primary" },
          { title: "Public and regional resources", text: "Shared infrastructure lowers delivery and coordination risk.", meta: "De-risking", tone: "gold" },
          { title: "Global donor or investor", text: "Independent assessment completes the financing round.", meta: "Scale", tone: "accent" },
        ] : [
          { title: "Людина й громада", text: "Посильний внесок підтверджує локальну потребу та згоду.", meta: "Потреба", tone: "accent" },
          { title: "Бізнес і локальні фонди", text: "Співфінансування перевіряє підтримку поза першим колом.", meta: "Валідація", tone: "primary" },
          { title: "Державні й регіональні ресурси", text: "Спільна інфраструктура знижує ризик надання та координації.", meta: "Зниження ризику", tone: "gold" },
          { title: "Глобальний донор чи інвестор", text: "Незалежна оцінка завершує раунд фінансування.", meta: "Масштаб", tone: "accent" },
        ]} />
      </VisualStory>

      <VisualStory
        id="aap"
        eyebrow={en ? "03 · AAP trigger" : "03 · AAP-тригер"}
        title={en ? "Feedback can pause the route, not just decorate a report" : "Зворотний зв’язок може зупинити маршрут, а не лише прикрасити звіт"}
        takeaway={en ? "Decision: give the affected person a visible way to question, pause or change the service route." : "Для рішення: дати людині, якої стосується допомога, видимий спосіб поставити під сумнів, призупинити або змінити маршрут послуги."}
        kind="sequence"
        evidence={{ source: en ? "AAP principle and the operational boundaries in the supplied loop brief" : "Принцип AAP та операційні межі з наданого циклічного брифу", method: en ? "Decision flow with human review; no automatic clinical referral" : "Схема рішення з перевіркою людиною; без автоматичного клінічного направлення", confidence: "model" }}
        details={en ? "Service confirmation, service acceptance, financial authorisation, settlement and clinical outcome are five different states. A complaint must not silently erase the underlying record." : "Підтвердження послуги, її приймання, фінансовий дозвіл, зарахування й клінічний результат — п’ять різних станів. Скарга не повинна непомітно стирати вихідний запис."}
      >
        <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3 items-stretch">
          {(en ? [
            { title: "Signal", text: "Feedback, complaint, missed session or reported mismatch." },
            { title: "Human review", text: "Separate facts, consent, safety, service acceptance and payment status." },
            { title: "Recorded resolution", text: "Continue, pause, change provider or resolve the dispute with an audit trail." },
          ] : [
            { title: "Сигнал", text: "Відгук, скарга, пропущений сеанс або повідомлена розбіжність." },
            { title: "Перевірка людиною", text: "Відокремити факти, згоду, безпеку, приймання послуги й стан платежу." },
            { title: "Зафіксоване рішення", text: "Продовжити, призупинити, змінити фахівця або вирішити спір із журналом дій." },
          ]).map((step, index) => (
            <div key={step.title} className="contents">
              <div className="rounded-lg border border-border/70 bg-background/35 p-5"><ShieldCheck className="h-5 w-5 text-accent mb-3" /><h3 className="font-display font-bold text-foreground">{step.title}</h3><p className="text-sm text-secondary-foreground mt-2">{step.text}</p></div>
              {index < 2 && <div className="flex items-center justify-center text-muted-foreground"><ArrowRight className="hidden md:block h-5 w-5" /><ArrowDown className="md:hidden h-5 w-5" /></div>}
            </div>
          ))}
        </div>
      </VisualStory>

      <VisualStory
        id="kpi"
        eyebrow={en ? "04 · Outcome KPIs" : "04 · KPI результату"}
        title={en ? "From service delivery to functioning" : "Від наданої послуги до функціонування"}
        takeaway={en ? "Decision: sessions are delivery evidence; completed recovery and functioning are the outcomes." : "Для рішення: сеанси — доказ надання послуги; завершене відновлення й функціонування — результат."}
        kind="tree"
        evidence={{ source: en ? "Feel Again outcome-metric rules" : "Правила показників результату Feel Again", method: en ? "Hierarchy separating delivery, clinical change and socioeconomic outcome" : "Ієрархія, що розділяє надання, клінічну зміну та соціально-економічний результат", confidence: "model" }}
        details={en ? "Do not infer GDP impact from session counts. Each arrow needs a defined cohort, denominator, observation period, time lag and confidence level." : "Не робіть висновок про вплив на ВВП із кількості сеансів. Кожна стрілка потребує визначеної когорти, знаменника, періоду спостереження, часового лагу та рівня впевненості."}
      >
        <div className="grid md:grid-cols-3 gap-3">
          {(en ? [
            { n: "01", title: "Service accepted", items: "Verified session · accepted work · payment status", note: "Delivery evidence" },
            { n: "02", title: "Recovery completed", items: "Course completion · symptom change · safety", note: "Clinical outcome" },
            { n: "03", title: "Functioning restored", items: "Daily functioning · return to work · DALY estimate", note: "Socioeconomic outcome" },
          ] : [
            { n: "01", title: "Послугу прийнято", items: "Перевірений сеанс · прийнята робота · стан платежу", note: "Доказ надання" },
            { n: "02", title: "Відновлення завершено", items: "Завершення курсу · зміна симптомів · безпека", note: "Клінічний результат" },
            { n: "03", title: "Функціонування відновлено", items: "Щоденне функціонування · повернення до праці · оцінка DALY", note: "Соціально-економічний результат" },
          ]).map((branch) => (
            <div key={branch.n} className="rounded-lg border border-border/70 bg-background/35 p-5">
              <div className="font-mono text-xs text-primary">{branch.n} · {branch.note}</div>
              <h3 className="font-display text-lg font-bold text-foreground mt-3">{branch.title}</h3>
              <p className="text-sm text-secondary-foreground mt-2">{branch.items}</p>
            </div>
          ))}
        </div>
      </VisualStory>
    </>
  );
};

export default SolutionsStory;
