import CabinetLayout from "@/components/users/CabinetLayout";
import CabinetPreview from "@/components/visuals/CabinetPreview";

const BeneficiaryPage = () => (
  <CabinetLayout
    tag="01 · Бенефіціар"
    tone="accent"
    title="Кабінет отримувача допомоги"
    lead="Анонімний вхід до маршруту, кошторису та зміни симптомів — без публічного обліку вашого діагнозу."
    journey={[
      { n: "01", t: "Перший контакт і згода", d: "Зрозумілі умови приватності, самозвернення або направлення партнера." },
      { n: "02", t: "Скринінг і вибір маршруту", d: "PHQ-9, GAD-7, PCL-5 підтримують триаж, але не ставлять автоматичний діагноз." },
      { n: "03", t: "Вибір фахівця", d: "Перелік за компетенцією, протоколом і доступністю; остаточний вибір за вами." },
      { n: "04", t: "Сеанс і підтвердження", d: "Спільний старт і завершення; геолокація лише за окремо погодженим протоколом." },
      { n: "05", t: "План і зворотний зв’язок", d: "Тривалість визначає клінічний протокол; після сеансу можна залишити відгук." },
      { n: "06", t: "Пауза або зміна маршруту", d: "Скарга чи невідповідність запускає перевірку людиною, а не приховану автоматичну дію." },
      { n: "07", t: "Стан фінансування", d: "Окремо видно ресурс програми, приймання послуги та стан розрахунку." },
      { n: "08", t: "Прогрес і функціонування", d: "Завершення курсу, динаміка шкал і повернення до щоденного життя." },
    ]}
    fields={[
      { k: "id", label: "Анонімний ідентифікатор / пошта", required: true, placeholder: "anon-7A1F@feelagain" },
      { k: "pin", label: "Одноразовий PIN", type: "password", required: true, helper: "Надійде у вибраному захищеному каналі." },
      { k: "region", label: "Регіон", placeholder: "наприклад, Київ / UA-32" },
    ]}
    submitLabel="Увійти до кабінету"
    note="Приватність за замовчуванням: діагнози не прив’язані до публічного імені; донорські звіти містять лише знеособлені агрегати."
  >
    <CabinetPreview
      question="Мені допоможуть і не поставлять на облік?"
      questionEn="Will I get help without being put on a public register?"
      resultUa="Результат: зрозумілий маршрут, кошторис і власна динаміка — з контролем над тим, що передається далі."
      resultEn="Result: a clear route, budget and personal trend, with control over what is shared next."
      recommendationUa="Перед початком перевірте згоду, платника та спосіб призупинити або змінити маршрут."
      recommendationEn="Before starting, check consent, the payer and how to pause or change the route."
      metrics={[
        { ua: "Статус реабілітації", en: "Rehabilitation status", noteUa: "Поточний етап, наступна дія і можливість паузи.", noteEn: "Current stage, next action and the option to pause." },
        { ua: "Кошторис", en: "Budget", noteUa: "Хто платить, який ресурс погоджено і що вже розраховано.", noteEn: "Who pays, which resource was agreed and what has settled." },
        { ua: "Зміна симптомів", en: "Symptom change", noteUa: "Динаміка шкал у часі, а не поодинока оцінка.", noteEn: "Scale trends over time rather than a single score." },
      ]}
    />
  </CabinetLayout>
);

export default BeneficiaryPage;
