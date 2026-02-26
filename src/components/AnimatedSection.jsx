/**
 * AnimatedSection.jsx — Reusable scroll-triggered fade-in animation wrapper.
 * Wraps any section to add a smooth entrance animation on scroll.
 */
import { motion } from "framer-motion";

const sectionVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function AnimatedSection({ children, className = "", id = "" }) {
  return (
    <motion.section
      id={id}
      className={className}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </motion.section>
  );
}
