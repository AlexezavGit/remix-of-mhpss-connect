import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, Check, CircleHelp, Pause, UserRound } from "lucide-react";
import { useT } from "@/i18n";
import VisualStory from "./VisualStory";

type Role = "all" | "beneficiary" | "provider" | "patron" | "auditor";
type Event = { title: string; text: string; roles: Exclude<Role, "all">[]; question?: string; branch?: boolean };

const roleMeta: Record<Exclude<Role, "all">, { ua: string; en: string; to: string }> = {
  beneficiary: { ua: "Бенефіціар", en: "Beneficiary", to: "/users/beneficiary#signin" },
  provider: { ua: "Надавач", en: "Provider", to: "/users/provider#signin" },
  patron: { ua: "Актор-патрон", en: "Patron", to: "/users/donor#signin" },
  auditor: { ua: "Публічний контроль", en: "Public oversight", to: "/users/auditor#signin" },
};

const LifecycleMap = () => {
  const { lang } = useT();
  const en = lang === "en";
  const [role, setRole] = useState<Role>("all");

  const events: Event[] = en ? [
    { question: "What does the person need?", title: "First contact and consent", text: "Self-referral or partner referral. The person sees privacy terms and can choose a non-clinical route.", roles: ["beneficiary", "auditor"] },
    { title: "Screening and route", text: "A questionnaire supports triage; it does not make a diagnosis or an automatic clinical referral.", roles: ["beneficiary", "provider"] },
    { question: "Is the resource agreed before the service?", title: "Funding programme", text: "The patron defines cohort, protocol, budget and reporting rules before an obligation is created.", roles: ["patron", "auditor"] },
    { title: "Escrow reservation", text: "The agreed resource is reserved for the programme, including diagnostic or trial sessions where applicable.", roles: ["patron", "auditor"] },
    { question: "Who can provide suitable help?", title: "Verified provider and free choice", text: "Competence, protocol and workload inform a shortlist; the beneficiary retains provider choice.", roles: ["beneficiary", "provider"] },
    { title: "Session handshake", text: "Start and stop are confirmed by both sides. Location is optional only where an approved protocol requires it.", roles: ["beneficiary", "provider"] },
    { question: "Was the service actually delivered?", title: "Service confirmation", text: "Delivery evidence is recorded separately from clinical improvement and payment authorisation.", roles: ["beneficiary", "provider", "auditor"] },
    { title: "Feedback and clinical scales", text: "The person can report a mismatch; standardised measures record change over time rather than a single impression.", roles: ["beneficiary", "provider", "auditor"] },
    { title: "Pause, review or change route", text: "An AAP signal triggers human review. The original event remains in the audit trail.", roles: ["beneficiary", "provider", "auditor"], branch: true },
    { question: "Who authorises and who settles?", title: "Acceptance and financial authorisation", text: "Accepted work can be paid independently of the final symptom measurement or an EHR entry.", roles: ["patron", "auditor"] },
    { title: "Settlement to the provider", text: "The financial system records authorisation, settlement and any dispute as separate states.", roles: ["provider", "patron", "auditor"] },
    { question: "What changed and what happens next?", title: "Outcome and reusable evidence", text: "De-identified reporting connects course completion, symptom change and functioning; the next cohort is a new decision.", roles: ["beneficiary", "provider", "patron", "auditor"] },
  ] : [
    { question: "Що потрібно людині?", title: "Перший контакт і згода", text: "Самозвернення або направлення партнера. Людина бачить умови приватності й може обрати неклінічний маршрут.", roles: ["beneficiary", "auditor"] },
    { title: "Скринінг і маршрут", text: "Опитувальник підтримує триаж; він не ставить діагноз і не створює автоматичного клінічного направлення.", roles: ["beneficiary", "provider"] },
    { question: "Чи погоджено ресурс до послуги?", title: "Програма фінансування", text: "Патрон визначає когорту, протокол, бюджет і правила звітності до створення зобов’язання.", roles: ["patron", "auditor"] },
    { title: "Резервування ескроу", text: "Погоджений ресурс резервується для програми, включно з діагностичним чи пробним сеансом, де це застосовно.", roles: ["patron", "auditor"] },
    { question: "Хто може надати відповідну допомогу?", title: "Перевірений надавач і вільний вибір", text: "Компетенція, протокол і навантаження формують перелік; бенефіціар зберігає вибір фахівця.", roles: ["beneficiary", "provider"] },
    { title: "Цифрове рукостискання сеансу", text: "Початок і завершення підтверджують обидві сторони. Геолокація — лише опція погодженого протоколу, не універсальна умова.", roles: ["beneficiary", "provider"] },
    { question: "Чи справді надано послугу?", title: "Підтвердження послуги", text: "Доказ надання записується окремо від клінічного покращення та фінансового дозволу.", roles: ["beneficiary", "provider", "auditor"] },
    { title: "Зворотний зв’язок і клінічні шкали", text: "Людина може повідомити про невідповідність; стандартизовані виміри показують динаміку, а не поодиноке враження.", roles: ["beneficiary", "provider", "auditor"] },
    { title: "Пауза, перевірка або зміна маршруту", text: "AAP-сигнал запускає перевірку людиною. Вихідна подія залишається в аудиторському журналі.", roles: ["beneficiary", "provider", "auditor"], branch: true },
    { question: "Хто дозволяє і хто зараховує платіж?", title: "Приймання та фінансовий дозвіл", text: "Прийняту роботу можна оплатити незалежно від фінального виміру симптомів або запису в ЕСОЗ.", roles: ["patron", "auditor"] },
    { title: "Зарахування надавачу", text: "Фінансова система окремо фіксує дозвіл, зарахування та можливий спір.", roles: ["provider", "patron", "auditor"] },
    { question: "Що змінилося і що далі?", title: "Результат і доказ для наступного рішення", text: "Знеособлена звітність пов’язує завершення курсу, зміну симптомів і функціонування; наступна когорта — нове рішення.", roles: ["beneficiary", "provider", "patron", "auditor"] },
  ];

  return (
    <VisualStory
      id="quest"
      eyebrow={en ? "Shared service lifecycle" : "Спільний життєвий цикл"}
      title={en ? "One sequence, four accountable roles" : "Одна послідовність — чотири відповідальні ролі"}
      takeaway={en ? "Choose a role to highlight your actions; questions mark decisions that can change the route." : "Оберіть роль, щоб підсвітити свої дії; питання позначають рішення, які можуть змінити маршрут."}
      kind="sequence"
      evidence={{ source: en ? "Content matrix §2–4 and operational boundaries C3–C5" : "Матриця контенту, розділи 2–4, та операційні межі C3–C5", method: en ? "Shared event sequence with role views and decision separators" : "Спільна послідовність подій із рольовими поданнями та розділювачами рішень", confidence: "model" }}
      details={en ? "This is the programme's target operating sequence, not evidence of a live production integration. Real payments, production EHR exchange and medical-data transfer require separate approval." : "Це цільова операційна послідовність програми, а не доказ працюючої виробничої інтеграції. Реальні платежі, виробничий обмін із ЕСОЗ і передача медичних даних потребують окремого погодження."}
    >
      <div className="flex gap-2 overflow-x-auto pb-3 no-scrollbar" role="group" aria-label={en ? "Highlight a role" : "Підсвітити роль"}>
        {(["all", "beneficiary", "provider", "patron", "auditor"] as Role[]).map((key) => (
          <button key={key} type="button" aria-pressed={role === key} onClick={() => setRole(key)} className={`shrink-0 min-h-10 px-3 rounded-full border text-xs font-mono transition-colors ${role === key ? "border-accent bg-accent/10 text-accent" : "border-border text-secondary-foreground hover:text-foreground"}`}>
            {key === "all" ? (en ? "Whole map" : "Вся карта") : roleMeta[key][lang]}
          </button>
        ))}
      </div>

      <ol className="relative mt-5 max-w-4xl mx-auto">
        <span className="absolute left-[15px] top-4 bottom-4 w-px bg-border" aria-hidden />
        {events.map((event, index) => {
          const active = role === "all" || event.roles.includes(role);
          return (
            <li key={`${event.title}-${index}`} className={`relative pl-12 pb-4 transition-opacity ${active ? "opacity-100" : "opacity-35"}`}>
              {event.question && (
                <div className="mb-3 -ml-12 pl-0 pt-3 flex items-start gap-3">
                  <CircleHelp className="h-5 w-5 text-[hsl(var(--gold-bright))] shrink-0" />
                  <h3 className="font-display text-base md:text-lg font-bold text-[hsl(var(--gold-bright))]">{event.question}</h3>
                </div>
              )}
              <span className={`absolute left-[9px] ${event.question ? "top-[62px]" : "top-5"} w-3.5 h-3.5 rounded-full ring-4 ring-card ${event.branch ? "bg-[hsl(var(--gold-bright))]" : "bg-accent"}`} aria-hidden />
              <article className={`rounded-lg border p-4 md:p-5 ${event.branch ? "border-[hsl(var(--gold)/0.4)] bg-[hsl(var(--gold)/0.05)]" : "border-border/70 bg-background/35"}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div><div className="font-mono text-[10px] text-muted-foreground mb-1">{String(index + 1).padStart(2, "0")}</div><h4 className="font-display text-base font-bold text-foreground">{event.title}</h4></div>
                  <div className="flex flex-wrap justify-end gap-1.5">{event.roles.map((key) => <span key={key} className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[10px] ${role === key ? "border-accent text-accent" : "border-border/60 text-muted-foreground"}`}><UserRound className="h-3 w-3" />{roleMeta[key][lang]}</span>)}</div>
                </div>
                <p className="text-sm text-secondary-foreground leading-relaxed mt-2">{event.text}</p>
                {event.branch && <div className="mt-3 inline-flex items-center gap-2 text-xs text-[hsl(var(--gold-bright))]"><Pause className="h-3.5 w-3.5" />{en ? "Alternative branch, not a silent failure" : "Альтернативна гілка, а не прихований збій"}</div>}
              </article>
              {index < events.length - 1 && <ArrowDown className="absolute left-[10px] -bottom-1 h-3.5 w-3.5 text-muted-foreground" aria-hidden />}
            </li>
          );
        })}
      </ol>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2 mt-6">
        {(Object.keys(roleMeta) as Exclude<Role, "all">[]).map((key) => (
          <Link key={key} to={roleMeta[key].to} className="rounded-lg border border-border/70 p-4 hover:border-accent transition-colors group">
            <Check className="h-4 w-4 text-accent mb-2" />
            <div className="font-display text-sm font-bold text-foreground group-hover:text-accent">{roleMeta[key][lang]}</div>
            <div className="text-xs text-muted-foreground mt-1">{en ? "Open role entry →" : "Відкрити рольовий вхід →"}</div>
          </Link>
        ))}
      </div>
    </VisualStory>
  );
};

export default LifecycleMap;
