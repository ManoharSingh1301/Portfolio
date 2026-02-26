/**
 * Experience.jsx — Work experience timeline with gradient accent.
 */
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import ExperienceCard from "../components/ExperienceCard";
import { experienceData } from "../data/portfolio";

export default function Experience() {
  return (
    <AnimatedSection id="experience" className="relative py-24 overflow-hidden bg-white dark:bg-gray-900">
      <div className="pointer-events-none absolute left-0 bottom-0 h-72 w-72 rounded-full bg-indigo-200 opacity-15 blur-3xl dark:bg-indigo-800 dark:opacity-10" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey so far"
        />

        <div className="mt-8">
          {experienceData.map((exp, i) => (
            <ExperienceCard key={i} experience={exp} index={i} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
