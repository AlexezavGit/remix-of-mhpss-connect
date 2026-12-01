import CabinetLayout from "@/components/users/CabinetLayout";
import CabinetPreview from "@/components/visuals/CabinetPreview";

const ProviderPage = () => (
  <CabinetLayout
    tag="02 · Надавач"
    tone="primary"
    title="Кабінет надавача допомоги"
    lead="Портфоліо, якість, прогноз доходу та навантаження — щоб формалізована практика була сталою, а не новим шляхом до вигорання."
    journey={[
      { n: "01", t: "Підтвердження компетенції", d: "Перевірений документ, область практики та межі протоколу." },
      { n: "02", t: "Профіль і доступність", d: "Формат роботи, мова, регіон, поточне навантаження та вільні години." },
      { n: "03", t: "Прийом звернення", d: "Погодження протоколу та ресурсу до зобов’язання на послугу." },
      { n: "04", t: "Проведення сеансу", d: "Спільний старт і завершення, окремий запис факту надання." },
      { n: "05", t: "Шкали і супервізія", d: "Динаміка результатів, відгук і супервізійна перевірка складних випадків." },
      { n: "06", t: "Звіт без подвійного обліку", d: "Стандартизована подія для погоджених систем, без автоматичного клінічного висновку." },
      { n: "07", t: "Дозвіл і зарахування", d: "Оплата прийнятої роботи не залежить від фінального виміру симптомів." },
      { n: "08", t: "Якість і стале навантаження", d: "Портфоліо, дохід, супервізія та межі навантаження в одному поданні." },
    ]}
    fields={[
      { k: "email", label: "Робоча пошта", type: "email", required: true },
      { k: "license", label: "Номер документа / ідентифікатор", required: true, placeholder: "did:fa:prov:XXXXX" },
      { k: "scope", label: "Область практики", placeholder: "CBT, EMDR, VR (Bravemind)" },
      { k: "pw", label: "Пароль", type: "password", required: true },
    ]}
    submitLabel="Увійти як фахівець"
    note="Строк перевірки залежить від документів і погодженої процедури. Доступ до звернень відкривається лише після підтвердження."
  >
    <CabinetPreview
      question="Чи зароблю я більше, ніж у тіні, і не вигорю?"
      questionEn="Will I earn more than in the shadow economy without burning out?"
      resultUa="Результат: дохід і якість розглядаються разом із навантаженням, а не замість нього."
      resultEn="Result: income and quality are assessed together with workload, never instead of it."
      recommendationUa="Перед прийманням нового звернення звірте вільні години, оплату та супервізійну підтримку."
      recommendationEn="Before accepting a referral, check available hours, payment and supervision support."
      metrics={[
        { ua: "Портфоліо та ранкінг", en: "Portfolio and ranking", noteUa: "Прийняті послуги, завершення, відгуки та якість з поясненням методу.", noteEn: "Accepted services, completion, feedback and quality with the method explained." },
        { ua: "Прогноз доходу", en: "Income forecast", noteUa: "Погоджені програми, ставки, дозволи й фактичні зарахування.", noteEn: "Agreed programmes, rates, authorisations and actual settlement." },
        { ua: "Навантаження", en: "Workload", noteUa: "Вільні години, інтенсивність, паузи та супервізійна підтримка.", noteEn: "Available hours, intensity, breaks and supervision support." },
      ]}
    />
  </CabinetLayout>
);

export default ProviderPage;
