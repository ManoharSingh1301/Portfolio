/**
 * Skills.jsx — Categorized technical skills with creative layout.
 */
import { motion } from "framer-motion";
import { Code2, Globe, Database, Cpu } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import SkillBadge from "../components/SkillBadge";
import { skillsData } from "../data/portfolio";

const categoryIcons = {
  Languages: { icon: Code2, gradient: "from-blue-500 to-cyan-500" },
  "Web & Frameworks": { icon: Globe, gradient: "from-violet-500 to-purple-500" },
  "Databases & Tools": { icon: Database, gradient: "from-emerald-500 to-teal-500" },
  "Core Competencies": { icon: Cpu, gradient: "from-orange-500 to-amber-500" },
};

export default function Skills() {
  return (
    <AnimatedSection id="skills" className="relative py-24 overflow-hidden bg-white dark:bg-gray-900">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-200 opacity-15 blur-3xl dark:bg-violet-800 dark:opacity-10" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Tech Stack"
          subtitle="Technologies and tools I work with"
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {skillsData.map((group, gi) => {
            const cat = categoryIcons[group.category] || { icon: Code2, gradient: "from-gray-500 to-gray-600" };
            const Icon = cat.icon;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: gi * 0.1, duration: 0.5 }}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-6 transition-all hover:shadow-lg hover:shadow-gray-200/50 dark:border-gray-700 dark:bg-gray-800 dark:hover:shadow-gray-900/50"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${cat.gradient} text-white shadow-lg`}
                  >
                    <Icon size={18} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, i) => (
                    <SkillBadge key={skill} name={skill} index={i} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
