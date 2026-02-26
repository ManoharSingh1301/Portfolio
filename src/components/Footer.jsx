/**
 * Footer.jsx — Site footer with copyright, social links, and credit.
 */
import { Github, Linkedin, Globe, Heart } from "lucide-react";
import { personalInfo } from "../data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white py-8 dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          {/* Copyright */}
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href={personalInfo.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition-colors hover:text-gray-700 dark:hover:text-gray-200"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={personalInfo.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition-colors hover:text-gray-700 dark:hover:text-gray-200"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={personalInfo.socialLinks.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition-colors hover:text-gray-700 dark:hover:text-gray-200"
              aria-label="Portfolio"
            >
              <Globe size={18} />
            </a>
          </div>

          {/* Built with */}
          <p className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
            Built with <Heart size={14} className="text-red-500" /> using React
          </p>
        </div>
      </div>
    </footer>
  );
}
