/**
 * Achievements.jsx — Creative achievements section with numbered items and trophy gradient.
 */
import { motion } from "framer-motion";
import { Trophy, ExternalLink, Medal, Star } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import { achievementsData } from "../data/portfolio";

const icons = [Trophy, Medal, Star];

export default function Achievements() {
  return (
    <AnimatedSection id="achievements" className="relative py-24 overflow-hidden bg-white dark:bg-gray-900">
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-amber-200 opacity-15 blur-3xl dark:bg-amber-800 dark:opacity-10" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Achievements"
          subtitle="Milestones and things I'm proud of"
        />

        <div className="space-y-4">
          {achievementsData.map((achievement, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ x: 6 }}
                className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm transition-all hover:border-amber-300 hover:shadow-lg hover:shadow-amber-500/5 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-amber-600"
              >
                {/* Icon */}
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/25">
                  <Icon size={20} />
                </div>

                {/* Text */}
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-700 sm:text-base dark:text-gray-300">
                    {achievement.text}
                  </p>
                  {achievement.link && (
                    <a
                      href={achievement.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 transition-colors hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300"
                    >
                      <ExternalLink size={13} /> {achievement.linkLabel}
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
