import { motion } from "framer-motion";
import LifecycleMap from "@/components/visuals/LifecycleMap";
import SiteFooter from "@/components/SiteFooter";
import { usePageSections } from "@/context/PageNavContext";
import { useT } from "@/i18n";

const UsersPage = () => {
  const { lang } = useT();
  const en = lang === "en";
  usePageSections([{ id: "quest", label: en ? "Lifecycle" : "Життєвий цикл" }]);

  return (
    <div className="min-h-screen">
      <section id="intro" className="pt-14 md:pt-20 pb-8">
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="tag-gold mb-3">{en ? "Users · shared entry" : "Користувачам · спільний вхід"}</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold mt-4 mb-5 tracking-tight text-foreground">
              {en ? "Find your place in the service lifecycle" : "Знайдіть своє місце в життєвому циклі послуги"}
            </h1>
            <p className="text-lg text-secondary-foreground leading-relaxed">
              {en ? "One shared sequence replaces three disconnected descriptions. Highlight your role, follow the decision questions and open the relevant sign-in at the end." : "Одна спільна послідовність замінює три роз’єднані описи. Підсвітіть свою роль, пройдіть питання рішень і відкрийте відповідний вхід наприкінці."}
            </p>
          </motion.div>
        </div>
      </section>
      <LifecycleMap />
      <SiteFooter />
    </div>
  );
};

export default UsersPage;
