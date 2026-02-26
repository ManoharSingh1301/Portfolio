/**
 * Experience.jsx — Work experience timeline section.
 */
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import ExperienceCard from "../components/ExperienceCard";
import { experienceData } from "../data/portfolio";

export default function Experience() {
  return (
    <AnimatedSection id="experience" className="py-20">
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
