import CabinetLayout from "@/components/users/CabinetLayout";
import CabinetPreview from "@/components/visuals/CabinetPreview";

const AuditorPage = () => (
  <CabinetLayout
    tag="04 · Публічний контроль"
    tone="accent"
    title="Кабінет незалежної перевірки"
    lead="Розбіжності, аномалії та стан джерел — окремо від програмних висновків і персональних даних."
    journey={[
      { n: "01", t: "Обрати обсяг перевірки", d: "Період, програма, регіон і дозволений рівень деталізації." },
      { n: "02", t: "Звірити джерело та зріз", d: "Дата спостереження, одиниця, знаменник і статус каналу." },
      { n: "03", t: "Простежити ланцюг події", d: "Послуга, приймання, фінансовий дозвіл, зарахування й результат — окремі стани." },
      { n: "04", t: "Позначити розбіжність", d: "Не змінювати первинний запис; додати знахідку та доказ." },
      { n: "05", t: "Передати на розгляд", d: "Відповідальний, строк відповіді та публічний статус вирішення." },
      { n: "06", t: "Перевірити закриття", d: "Повторна звірка після виправлення або відновлення джерела." },
    ]}
    fields={[
      { k: "org", label: "Організація / незалежний аудитор", required: true },
      { k: "email", label: "Робоча пошта", type: "email", required: true },
      { k: "mandate", label: "Підстава доступу", required: true, helper: "Запрошення, мандат або публічний контур." },
      { k: "pw", label: "Пароль", type: "password", required: true },
    ]}
    submitLabel="Увійти як аудитор"
    note="Доступ до персональних чи службових записів потребує окремих прав. Публічні агрегати не відкривають доступ до картки людини."
  >
    <CabinetPreview
      question="Що можна перевірити незалежно?"
      questionEn="What can be independently verified?"
      resultUa="Результат: відтворюваний ланцюг від показника до первинного зрізу та статусу розбіжності."
      resultEn="Result: a reproducible chain from each metric to the source snapshot and discrepancy status."
      recommendationUa="Починайте зі статусу джерела й знаменника, а не з вигляду діаграми."
      recommendationEn="Start with source status and denominator, not with how the chart looks."
      metrics={[
        { ua: "Розбіжності", en: "Discrepancies", noteUa: "Різниця між пов’язаними подіями, зрізами або звітами.", noteEn: "Differences between linked events, snapshots or reports." },
        { ua: "Аномалії", en: "Anomalies", noteUa: "Сигнал для перевірки, а не автоматичний доказ порушення.", noteEn: "A review signal, not automatic proof of wrongdoing." },
        { ua: "Стан джерел", en: "Source status", noteUa: "Свіжість, доступ, остання помилка та відновлення.", noteEn: "Freshness, access, last failure and recovery." },
      ]}
    />
  </CabinetLayout>
);

export default AuditorPage;
