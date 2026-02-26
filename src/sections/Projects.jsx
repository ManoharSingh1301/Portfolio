/**
 * Projects.jsx — Showcase of key projects with creative heading.
 */
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { projectsData } from "../data/portfolio";

export default function Projects() {
  return (
    <AnimatedSection id="projects" className="relative py-24 overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-pink-200 opacity-15 blur-3xl dark:bg-pink-800 dark:opacity-10" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Projects"
          subtitle="Things I've built from scratch"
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
