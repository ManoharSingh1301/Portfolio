/**
 * Projects.jsx — Showcase of key projects.
 */
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { projectsData } from "../data/portfolio";

export default function Projects() {
  return (
    <AnimatedSection id="projects" className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Projects"
          subtitle="Some of the things I've built"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project, i) => (
            <ProjectCard key={i} project={project} index={i} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
