import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DataStory from "@/components/visuals/DataStory";
import SiteFooter from "@/components/SiteFooter";
import { usePageSections } from "@/context/PageNavContext";
import { useT } from "@/i18n";

const Index = () => {
  const { lang } = useT();
  const en = lang === "en";
  usePageSections([
    { id: "gap", label: en ? "Coverage gap" : "Розрив" },
    { id: "cost", label: en ? "Cost" : "Ціна" },
    { id: "scenarios", label: en ? "Scenarios" : "Сценарії" },
    { id: "mhei", label: "MHEI" },
    { id: "sources", label: en ? "Sources" : "Джерела" },
  ]);

  return (
    <div className="min-h-screen">
      <section id="hero" className="pt-14 md:pt-20 pb-10 md:pb-14">
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
            <span className="tag-gold mb-4">{en ? "Data and insights · static evidence view" : "Дані та інсайти · статичний доказовий огляд"}</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold mt-5 mb-5 tracking-tight text-foreground leading-[1.04]">
              {en ? "See the gap before funding the answer" : "Спершу побачити розрив — потім фінансувати відповідь"}
            </h1>
            <p className="text-lg text-secondary-foreground leading-relaxed max-w-3xl">
              {en ? "Five views connect need, coverage, delay, scenarios and source quality. Every figure keeps its unit, method and confidence status." : "П’ять подань пов’язують потребу, покриття, затримку, сценарії та якість джерел. Кожне число зберігає одиницю, метод і рівень впевненості."}
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <a href="#gap" className="inline-flex items-center gap-2 min-h-11 px-4 rounded-md bg-accent text-accent-foreground text-sm font-semibold">{en ? "Start with the gap" : "Почати з розриву"}<ArrowRight className="h-4 w-4" /></a>
              <Link to="/methodology" className="inline-flex items-center min-h-11 px-4 rounded-md border border-border text-sm text-secondary-foreground hover:text-foreground hover:border-accent transition-colors">{en ? "How to read the visuals" : "Як читати візуалізації"}</Link>
            </div>
          </motion.div>
        </div>
      </section>
      <DataStory />
      <SiteFooter />
    </div>
  );
};

export default Index;
