/**
 * Hero.jsx — Immersive hero with animated gradient text, typewriter roles,
 * floating blobs, and a code snippet personality touch.
 */
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, ArrowDown, Globe, Code2 } from "lucide-react";
import { personalInfo } from "../data/portfolio";

// Typewriter roles that cycle
const roles = [
  "Full-Stack Developer",
  "Problem Solver",
  "ML Enthusiast",
  "Football Player ⚽",
  "500+ DSA Problems",
  "Cloud Explorer",
];

// Stagger children
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};
const item = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function TypewriterRole() {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, index]);

  return (
    <span className="gradient-text">
      {displayed}
      <span className="ml-0.5 inline-block w-0.5 animate-pulse bg-violet-500 align-middle" style={{ height: "1.1em" }} />
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16"
    >
      {/* ── Animated background blobs ── */}
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-blob absolute -top-32 -left-32 h-96 w-96 rounded-full bg-violet-300 opacity-25 mix-blend-multiply blur-3xl dark:bg-violet-700 dark:opacity-15 dark:mix-blend-normal" />
        <div className="animate-blob animation-delay-2000 absolute top-1/4 -right-32 h-96 w-96 rounded-full bg-indigo-300 opacity-25 mix-blend-multiply blur-3xl dark:bg-indigo-700 dark:opacity-15 dark:mix-blend-normal" />
        <div className="animate-blob animation-delay-4000 absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-pink-300 opacity-20 mix-blend-multiply blur-3xl dark:bg-pink-700 dark:opacity-10 dark:mix-blend-normal" />
      </div>

      {/* ── Grid pattern overlay ── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236366f1' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8"
      >
        {/* Status badge */}
        <motion.div variants={item} className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 dark:border-emerald-800 dark:bg-emerald-950">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
            Available for opportunities
          </span>
        </motion.div>

        {/* Greeting */}
        <motion.p
          variants={item}
          className="mb-3 text-base font-medium text-gray-500 dark:text-gray-400"
        >
          Hey there! I&apos;m
        </motion.p>

        {/* Name — big gradient */}
        <motion.h1
          variants={item}
          className="text-5xl font-black tracking-tight sm:text-7xl lg:text-8xl"
        >
          <span className="gradient-text">{personalInfo.name}</span>
        </motion.h1>

        {/* Typewriter role */}
        <motion.div variants={item} className="mt-5 h-10 text-xl font-semibold sm:text-2xl lg:text-3xl">
          <TypewriterRole />
        </motion.div>

        {/* Title */}
        <motion.p
          variants={item}
          className="mx-auto mt-4 max-w-2xl text-base text-gray-500 sm:text-lg dark:text-gray-400"
        >
          {personalInfo.title}
        </motion.p>

        {/* Contact row */}
        <motion.div
          variants={item}
          className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-400 dark:text-gray-500"
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-violet-600 dark:hover:text-violet-400"
          >
            <Mail size={14} /> {personalInfo.email}
          </a>
          <span className="hidden h-1 w-1 rounded-full bg-gray-300 dark:bg-gray-600 sm:block" />
          <a
            href={`tel:${personalInfo.phone}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-violet-600 dark:hover:text-violet-400"
          >
            <Phone size={14} /> {personalInfo.phone}
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={item}
          className="mt-8 flex items-center justify-center gap-3"
        >
          {[
            { href: personalInfo.socialLinks.github, icon: Github, label: "GitHub" },
            { href: personalInfo.socialLinks.linkedin, icon: Linkedin, label: "LinkedIn" },
            { href: personalInfo.socialLinks.portfolio, icon: Globe, label: "Portfolio" },
          ].map(({ href, icon: Icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group rounded-xl border border-gray-200 bg-white p-3 text-gray-500 shadow-sm transition-all hover:border-violet-300 hover:text-violet-600 hover:shadow-lg hover:shadow-violet-500/10 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:border-violet-600 dark:hover:text-violet-400"
              aria-label={label}
            >
              <Icon size={20} />
            </motion.a>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-3.5 text-sm font-bold text-white shadow-xl shadow-violet-500/25 transition-all hover:shadow-2xl hover:shadow-violet-500/30"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Code2 size={16} /> View My Work
            </span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-indigo-600 to-violet-600 transition-transform duration-300 group-hover:translate-x-0" />
          </a>
          <a
            href="#contact"
            className="rounded-2xl border-2 border-gray-200 bg-white px-8 py-3.5 text-sm font-bold text-gray-700 transition-all hover:border-violet-300 hover:text-violet-600 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-violet-600 dark:hover:text-violet-400"
          >
            Get in Touch
          </a>
        </motion.div>

        {/* Scroll down */}
        <motion.div variants={item} className="mt-20">
          <a href="#about" aria-label="Scroll down">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto flex h-12 w-7 items-start justify-center rounded-full border-2 border-gray-300 pt-2 dark:border-gray-600"
            >
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                <ArrowDown size={12} className="text-gray-400" />
              </motion.div>
            </motion.div>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
