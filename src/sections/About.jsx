/**
 * About.jsx — Creative about section with personality, stats, and code snippet.
 */
import { motion } from "framer-motion";
import { Code2, Brain, Cloud, Dribbble, Zap, Terminal } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import { aboutData } from "../data/portfolio";

const passionCards = [
  { icon: Code2, label: "Full-Stack Dev", color: "from-blue-500 to-cyan-500" },
  { icon: Brain, label: "AI / ML", color: "from-purple-500 to-pink-500" },
  { icon: Cloud, label: "Cloud Tech", color: "from-emerald-500 to-teal-500" },
  { icon: Dribbble, label: "Football ⚽", color: "from-orange-500 to-amber-500" },
];

export default function About() {
  return (
    <AnimatedSection id="about" className="relative py-24 overflow-hidden">
      {/* Subtle background accent */}
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-violet-200 opacity-20 blur-3xl dark:bg-violet-800 dark:opacity-10" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="About Me" subtitle={aboutData.tagline} />

        <div className="mt-12 grid gap-12 lg:grid-cols-5">
          {/* Left — story text (3 cols) */}
          <div className="space-y-6 lg:col-span-3">
            {aboutData.summary.split("\n\n").map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="text-base leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg"
              >
                {para}
              </motion.p>
            ))}

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4"
            >
              {aboutData.highlights.map(({ label, description }) => (
                <div
                  key={description}
                  className="group rounded-2xl border border-gray-200 bg-white p-4 text-center shadow-sm transition-all hover:border-violet-300 hover:shadow-lg hover:shadow-violet-500/5 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-violet-600"
                >
                  <p className="text-2xl font-black text-violet-600 dark:text-violet-400">
                    {label}
                  </p>
                  <p className="mt-1 text-xs font-medium text-gray-500 dark:text-gray-400">
                    {description}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — code snippet + passion cards (2 cols) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Terminal-style code snippet */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-900 shadow-2xl dark:border-gray-700"
            >
              <div className="flex items-center gap-2 border-b border-gray-700 px-4 py-3">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <div className="h-3 w-3 rounded-full bg-yellow-500" />
                <div className="h-3 w-3 rounded-full bg-green-500" />
                <span className="ml-2 flex items-center gap-1.5 text-xs text-gray-400">
                  <Terminal size={12} /> about_me.js
                </span>
              </div>
              <pre className="p-4 text-xs leading-relaxed sm:text-sm">
                <code className="text-gray-300">
                  <span className="text-violet-400">const</span>{" "}
                  <span className="text-blue-300">manohar</span>{" "}
                  <span className="text-gray-500">=</span> {"{\n"}
                  {"  "}
                  <span className="text-emerald-400">role</span>
                  <span className="text-gray-500">:</span>{" "}
                  <span className="text-amber-300">&quot;Programmer Analyst&quot;</span>
                  <span className="text-gray-500">,</span>
                  {"\n  "}
                  <span className="text-emerald-400">company</span>
                  <span className="text-gray-500">:</span>{" "}
                  <span className="text-amber-300">&quot;Cognizant&quot;</span>
                  <span className="text-gray-500">,</span>
                  {"\n  "}
                  <span className="text-emerald-400">skills</span>
                  <span className="text-gray-500">:</span> [
                  <span className="text-amber-300">&quot;Java&quot;</span>
                  <span className="text-gray-500">,</span>{" "}
                  <span className="text-amber-300">&quot;React&quot;</span>
                  <span className="text-gray-500">,</span>{" "}
                  <span className="text-amber-300">&quot;Node&quot;</span>],
                  {"\n  "}
                  <span className="text-emerald-400">passion</span>
                  <span className="text-gray-500">:</span>{" "}
                  <span className="text-amber-300">&quot;Code &amp; Football ⚽&quot;</span>
                  <span className="text-gray-500">,</span>
                  {"\n  "}
                  <span className="text-emerald-400">motto</span>
                  <span className="text-gray-500">:</span>{" "}
                  <span className="text-amber-300">&quot;Ship it or lose it&quot;</span>
                  {"\n"}
                  {"}"}<span className="text-gray-500">;</span>
                </code>
              </pre>
            </motion.div>

            {/* Passion cards grid */}
            <div className="grid grid-cols-2 gap-3">
              {passionCards.map(({ icon: Icon, label, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="group cursor-default rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
                >
                  <div
                    className={`mb-2 inline-flex rounded-xl bg-gradient-to-br ${color} p-2.5 text-white shadow-lg transition-transform group-hover:scale-110`}
                  >
                    <Icon size={18} />
                  </div>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    {label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
