/**
 * Education.jsx — Education section with enhanced card design.
 */
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import { educationData } from "../data/portfolio";

export default function Education() {
  return (
    <AnimatedSection id="education" className="relative py-24 overflow-hidden">
      <div className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 rounded-full bg-emerald-200 opacity-15 blur-3xl dark:bg-emerald-800 dark:opacity-10" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Education" subtitle="My academic background" />

        <div className="space-y-6">
          {educationData.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:shadow-gray-200/50 sm:p-8 dark:border-gray-700 dark:bg-gray-800 dark:hover:shadow-gray-900/50"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                {/* Icon */}
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 text-white shadow-lg shadow-violet-500/25">
                  <GraduationCap size={26} />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-semibold text-violet-600 dark:text-violet-400">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="mt-1 inline-block rounded-lg bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700 sm:mt-0 dark:bg-violet-950 dark:text-violet-300">
                      {edu.period}
                    </span>
                  </div>

                  {/* CGPA */}
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      CGPA:
                    </span>
                    <span className="rounded-lg bg-emerald-50 px-3 py-1 text-sm font-black text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                      {edu.cgpa}
                    </span>
                  </div>

                  {/* Coursework */}
                  {edu.coursework && (
                    <div className="mt-4">
                      <p className="mb-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                        Key Coursework:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
