import { motion } from "framer-motion";
import SolutionsStory from "@/components/visuals/SolutionsStory";
import OutputFormats from "@/components/OutputFormats";
import SiteFooter from "@/components/SiteFooter";
import { usePageSections } from "@/context/PageNavContext";
import { useT } from "@/i18n";

const SolutionsPage = () => {
  const { lang } = useT();
  const en = lang === "en";
  usePageSections([
    { id: "buses", label: en ? "Four buses" : "Чотири шини" },
    { id: "waterfall", label: en ? "Waterfall" : "Водоспад" },
    { id: "aap", label: "AAP" },
    { id: "kpi", label: "KPI" },
    { id: "outputs", label: en ? "Documents" : "Документи" },
  ]);

  return (
    <div className="min-h-screen">
      <section id="overview" className="pt-14 md:pt-20 pb-8 md:pb-10">
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="tag-fintech mb-3">{en ? "Solutions · operating model" : "Рішення · операційна модель"}</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold mt-4 mb-4 tracking-tight text-foreground">
              {en ? "Infrastructure that closes the evidence-to-payment loop" : "Інфраструктура, що замикає цикл від доказу до платежу"}
            </h1>
            <p className="text-base md:text-lg text-secondary-foreground max-w-2xl leading-relaxed">
              {en ? "Four connected buses organise data, verification, payment and blended finance. Train-for-Care supplies the capacity that makes the system usable." : "Чотири з’єднані шини організовують дані, верифікацію, платіж і змішане фінансування. Train-for-Care створює людську місткість, без якої система не працює."}
            </p>
          </motion.div>
        </div>
      </section>
      <SolutionsStory />
      <OutputFormats />
      <SiteFooter />
    </div>
  );
};

export default SolutionsPage;
