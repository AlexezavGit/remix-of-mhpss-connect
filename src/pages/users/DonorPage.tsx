import CabinetLayout from "@/components/users/CabinetLayout";
import CabinetPreview from "@/components/visuals/CabinetPreview";

const DonorPage = () => (
  <CabinetLayout
    tag="03 · Актор-патрон"
    tone="gold"
    title="Кабінет джерела фінансування"
    lead="Портфель, ефективність, прогноз і рекомендація — щоб простежити ресурс до прийнятої послуги та виміряного результату."
    journey={[
      { n: "01", t: "Програма фінансування", d: "Когорта, протокол, бюджет, період і правила звітності до зобов’язання." },
      { n: "02", t: "Резервування ресурсу", d: "Погоджений ескроу або інший ресурс із власником і межею використання." },
      { n: "03", t: "Допустимі виконавці", d: "Перевірена компетенція, доступність і вільний вибір фахівця бенефіціаром." },
      { n: "04", t: "Події та виключення", d: "Умови програми, пауза, спір і зміна маршруту мають окремі статуси." },
      { n: "05", t: "Приймання і фінансовий дозвіл", d: "Прийнята послуга та її оплата не підмінюються клінічним результатом." },
      { n: "06", t: "Портфельний дашборд", d: "Обсяг, етапи, відхилення та джерела без виставляння персональних даних." },
      { n: "07", t: "Ефективність і прогноз", d: "Завершення, зміна симптомів і функціонування з однаковими знаменниками." },
      { n: "08", t: "Рекомендація наступного рішення", d: "Продовжити, змінити, призупинити чи завершити фінансування з видимою підставою." },
    ]}
    fields={[
      { k: "org", label: "Організація", required: true, placeholder: "Назва вашої організації" },
      { k: "email", label: "Робоча пошта", type: "email", required: true },
      { k: "amount", label: "Плановий обсяг, USD", type: "text", placeholder: "наприклад, 500000" },
      { k: "focus", label: "Пріоритет когорти", placeholder: "ветерани · медики · діти ВПО" },
      { k: "pw", label: "Пароль", type: "password", required: true },
    ]}
    submitLabel="Увійти як патрон"
    note="Підключення платіжного ресурсу, KPI та брендованої звітності потребує окремого погодження; форма не створює фінансового зобов’язання."
  >
    <CabinetPreview
      question="Чи дійшли мої кошти туди, куди я їх дав?"
      questionEn="Did my money reach its intended destination?"
      resultUa="Результат: зв’язок програми, прийнятої послуги, розрахунку та результату без змішування цих станів."
      resultEn="Result: a link between programme, accepted service, settlement and outcome without conflating those states."
      recommendationUa="Наступне фінансування приймайте за ефективністю і прогалинами доказів, а не за кількістю показаних сеансів."
      recommendationEn="Base the next funding decision on effectiveness and evidence gaps, not on the number of sessions displayed."
      metrics={[
        { ua: "Портфель", en: "Portfolio", noteUa: "Зарезервовано, прийнято, дозволено, зараховано та у спорі.", noteEn: "Reserved, accepted, authorised, settled and disputed." },
        { ua: "Ефективність і прогноз", en: "Effectiveness and forecast", noteUa: "Однакові когорти, періоди, знаменники та сценарні допущення.", noteEn: "Consistent cohorts, periods, denominators and scenario assumptions." },
        { ua: "Рекомендація", en: "Recommendation", noteUa: "Продовжити, змінити, призупинити чи завершити — з поясненою підставою.", noteEn: "Continue, change, pause or close, with an explained rationale." },
      ]}
    />
  </CabinetLayout>
);

export default DonorPage;
