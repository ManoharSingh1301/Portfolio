/**
 * ProjectCard.jsx — Elevated project card with gradient border glow on hover.
 */
import { motion } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/10 dark:border-gray-700 dark:bg-gray-800 dark:hover:shadow-violet-500/5"
    >
      {/* Gradient border glow on hover */}
      <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-violet-500 via-indigo-500 to-pink-500 opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-30" />

      {/* Header with icon */}
      <div className="flex items-center gap-3 border-b border-gray-100 px-6 pt-6 pb-4 dark:border-gray-700">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 text-white shadow-lg shadow-violet-500/25">
          <Folder size={18} />
        </div>
        <h3 className="flex-1 text-lg font-bold text-gray-900 dark:text-white">
          {project.title}
        </h3>
      </div>

      <div className="flex flex-1 flex-col px-6 pt-4 pb-6">
        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-950 dark:text-violet-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Description */}
        <ul className="mt-4 flex-1 space-y-2">
          {project.description.map((point, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
            >
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-violet-500" />
              {point}
            </li>
          ))}
        </ul>

        {/* Links */}
        <div className="mt-6 flex gap-3">
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition-all hover:border-violet-400 hover:text-violet-600 dark:border-gray-600 dark:text-gray-400 dark:hover:border-violet-500 dark:hover:text-violet-400"
            >
              <Github size={15} /> Code
            </a>
          )}
          {project.projectLink && (
            <a
              href={project.projectLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-md shadow-violet-500/20 transition-all hover:shadow-lg hover:brightness-110"
            >
              <ExternalLink size={15} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
