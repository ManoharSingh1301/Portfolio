/**
 * Hero.jsx — Full-screen hero section with animated text and social links.
 */
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, ArrowDown, Globe } from "lucide-react";
import { personalInfo } from "../data/portfolio";

// Stagger children animation
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20"
    >
      {/* Background gradient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-indigo-200 opacity-30 blur-3xl dark:bg-indigo-800 dark:opacity-20" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-purple-200 opacity-30 blur-3xl dark:bg-purple-800 dark:opacity-20" />
        <div className="absolute left-1/2 top-1/3 h-60 w-60 -translate-x-1/2 rounded-full bg-pink-200 opacity-20 blur-3xl dark:bg-pink-800 dark:opacity-10" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
      >
        {/* Greeting */}
        <motion.p
          variants={item}
          className="mb-4 text-sm font-medium tracking-widest text-indigo-600 uppercase dark:text-indigo-400"
        >
          Hello, I&apos;m
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={item}
          className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl dark:text-white"
        >
          {personalInfo.name}
        </motion.h1>

        {/* Title */}
        <motion.p
          variants={item}
          className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 sm:text-xl dark:text-gray-400"
        >
          {personalInfo.title}
        </motion.p>

        {/* Contact info */}
        <motion.div
          variants={item}
          className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500 dark:text-gray-400"
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            <Mail size={15} /> {personalInfo.email}
          </a>
          <a
            href={`tel:${personalInfo.phone}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            <Phone size={15} /> {personalInfo.phone}
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={item}
          className="mt-8 flex items-center justify-center gap-3"
        >
          <a
            href={personalInfo.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-gray-300 p-2.5 text-gray-600 transition-all hover:border-indigo-500 hover:text-indigo-600 hover:shadow-md dark:border-gray-600 dark:text-gray-400 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href={personalInfo.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-gray-300 p-2.5 text-gray-600 transition-all hover:border-indigo-500 hover:text-indigo-600 hover:shadow-md dark:border-gray-600 dark:text-gray-400 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href={personalInfo.socialLinks.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-gray-300 p-2.5 text-gray-600 transition-all hover:border-indigo-500 hover:text-indigo-600 hover:shadow-md dark:border-gray-600 dark:text-gray-400 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
            aria-label="Portfolio"
          >
            <Globe size={20} />
          </a>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-500/30"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-all hover:border-indigo-300 hover:text-indigo-600 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
          >
            Get in Touch
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={item}
          className="mt-16"
        >
          <a href="#about" aria-label="Scroll down">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mx-auto flex h-10 w-6 items-start justify-center rounded-full border-2 border-gray-300 pt-1.5 dark:border-gray-600"
            >
              <ArrowDown size={12} className="text-gray-400" />
            </motion.div>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
