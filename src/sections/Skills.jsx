/**
 * Skills.jsx — Categorized technical skills with animated badges.
 */
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import SkillBadge from "../components/SkillBadge";
import { skillsData } from "../data/portfolio";

export default function Skills() {
  return (
    <AnimatedSection id="skills" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Technical Skills"
          subtitle="Technologies and tools I work with"
        />

        <div className="grid gap-8 sm:grid-cols-2">
          {skillsData.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
            >
              <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, i) => (
                  <SkillBadge key={skill} name={skill} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
