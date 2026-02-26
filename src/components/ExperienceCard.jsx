/**
 * ExperienceCard.jsx — Timeline-style experience card component.
 */
import { motion } from "framer-motion";
import { Briefcase, ExternalLink, Github } from "lucide-react";

export default function ExperienceCard({ experience, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative flex gap-6"
    >
      {/* Timeline dot & line */}
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
          <Briefcase size={18} />
        </div>
        {/* Vertical line */}
        <div className="w-0.5 flex-1 bg-gray-200 dark:bg-gray-700" />
      </div>

      {/* Content */}
      <div className="mb-8 flex-1 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              {experience.role}
            </h3>
            <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              {experience.company}
            </p>
          </div>
          <span className="mt-1 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 sm:mt-0 dark:bg-gray-700 dark:text-gray-400">
            {experience.period}
          </span>
        </div>

        <ul className="mt-4 space-y-2">
          {experience.description.map((point, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
            >
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo-500" />
              {point}
            </li>
          ))}
        </ul>

        {/* Tags */}
        {experience.tags && (
          <div className="mt-4 flex flex-wrap gap-2">
            {experience.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Links */}
        <div className="mt-4 flex flex-wrap gap-3">
          {experience.githubLink && (
            <a
              href={experience.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
            >
              <Github size={14} /> GitHub
            </a>
          )}
          {experience.certLink && (
            <a
              href={experience.certLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
            >
              <ExternalLink size={14} /> Certification
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
