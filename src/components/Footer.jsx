/**
 * Footer.jsx — Creative footer with personality.
 */
import { Github, Linkedin, Globe, Heart, Code2 } from "lucide-react";
import { personalInfo } from "../data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-gray-200 bg-white py-10 dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top row */}
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <a href="#hero" className="text-xl font-black text-gray-900 dark:text-white">
            {personalInfo.name.split(" ")[0]}
            <span className="text-violet-600 dark:text-violet-400">.</span>
          </a>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {[
              { href: personalInfo.socialLinks.github, icon: Github, label: "GitHub" },
              { href: personalInfo.socialLinks.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: personalInfo.socialLinks.portfolio, icon: Globe, label: "Portfolio" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-gray-200 p-2.5 text-gray-400 transition-all hover:border-violet-300 hover:text-violet-600 hover:shadow-sm dark:border-gray-700 dark:hover:border-violet-600 dark:hover:text-violet-400"
                aria-label={label}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          {/* Divider */}
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-gray-300 to-transparent dark:via-gray-700" />

          {/* Bottom row */}
          <div className="flex flex-col items-center gap-2 text-center text-sm text-gray-400 dark:text-gray-500">
            <p className="flex items-center gap-1.5">
              Crafted with <Heart size={13} className="text-red-500" /> and lots
              of <Code2 size={13} className="text-violet-500" /> using React
            </p>
            <p>
              &copy; {currentYear} {personalInfo.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
