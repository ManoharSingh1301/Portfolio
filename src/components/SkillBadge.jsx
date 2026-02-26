/**
 * SkillBadge.jsx — Animated skill badge with hover glow.
 */
import { motion } from "framer-motion";

export default function SkillBadge({ name, index = 0 }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      whileHover={{ scale: 1.08, y: -2 }}
      className="inline-block cursor-default rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all duration-300 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 hover:shadow-md hover:shadow-violet-500/5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-violet-600 dark:hover:bg-violet-950 dark:hover:text-violet-300"
    >
      {name}
    </motion.span>
  );
}
