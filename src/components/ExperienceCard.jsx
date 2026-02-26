/**
 * ExperienceCard.jsx — Modern timeline experience card with gradient dot.
 */
import { motion } from "framer-motion";
import { Briefcase, ExternalLink, Github } from "lucide-react";

export default function ExperienceCard({ experience, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="relative flex gap-5"
    >
      {/* Timeline dot & line */}
      <div className="flex flex-col items-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 text-white shadow-lg shadow-violet-500/25">
          <Briefcase size={18} />
        </div>
        <div className="w-px flex-1 bg-gradient-to-b from-violet-300 to-transparent dark:from-violet-700" />
      </div>

      {/* Content */}
      <div className="mb-8 flex-1 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-gray-200/50 dark:border-gray-700 dark:bg-gray-800 dark:hover:shadow-gray-900/50">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              {experience.role}
            </h3>
            <p className="text-sm font-semibold text-violet-600 dark:text-violet-400">
              {experience.company}
            </p>
          </div>
          <span className="mt-1 inline-block rounded-lg bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700 sm:mt-0 dark:bg-violet-950 dark:text-violet-300">
            {experience.period}
          </span>
        </div>

        <ul className="mt-4 space-y-2">
          {experience.description.map((point, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
            >
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-violet-500" />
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
                className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Links */}
        {(experience.githubLink || experience.certLink) && (
          <div className="mt-4 flex flex-wrap gap-3 border-t border-gray-100 pt-4 dark:border-gray-700">
            {experience.githubLink && (
              <a
                href={experience.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-violet-600 dark:text-gray-400 dark:hover:text-violet-400"
              >
                <Github size={14} /> GitHub
              </a>
            )}
            {experience.certLink && (
              <a
                href={experience.certLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-violet-600 dark:text-gray-400 dark:hover:text-violet-400"
              >
                <ExternalLink size={14} /> Certification
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
