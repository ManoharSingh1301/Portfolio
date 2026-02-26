/**
 * About.jsx — Professional summary section with highlights.
 */
import { Code2, Brain, Cloud, Settings } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import { aboutData } from "../data/portfolio";

const iconMap = [
  { icon: Code2, label: "Full-Stack Development", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-100 dark:bg-blue-950" },
  { icon: Brain, label: "AI / Machine Learning", color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-100 dark:bg-purple-950" },
  { icon: Cloud, label: "Cloud Technologies", color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-100 dark:bg-emerald-950" },
  { icon: Settings, label: "System Design", color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-100 dark:bg-orange-950" },
];

export default function About() {
  return (
    <AnimatedSection id="about" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="About Me" subtitle="A quick overview of who I am" />

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Text */}
          <div>
            <p className="text-base leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg">
              {aboutData.summary}
            </p>
          </div>

          {/* Highlight Cards */}
          <div className="grid grid-cols-2 gap-4">
            {iconMap.map(({ icon: Icon, label, color, bg }) => (
              <div
                key={label}
                className="group rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm transition-all hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
              >
                <div
                  className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl ${bg} ${color} transition-transform group-hover:scale-110`}
                >
                  <Icon size={22} />
                </div>
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
