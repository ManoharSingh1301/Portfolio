/**
 * Contact.jsx — Creative contact section with gradient CTA card.
 */
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, ArrowUpRight } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import SectionHeading from "../components/SectionHeading";
import { personalInfo } from "../data/portfolio";

const contactItems = [
  {
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: Mail,
    gradient: "from-violet-500 to-indigo-500",
  },
  {
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    icon: Phone,
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    label: "Location",
    value: personalInfo.location,
    href: null,
    icon: MapPin,
    gradient: "from-orange-500 to-amber-500",
  },
];

export default function Contact() {
  return (
    <AnimatedSection id="contact" className="relative py-24 overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-violet-200 opacity-20 blur-3xl dark:bg-violet-800 dark:opacity-10" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Get in Touch"
          subtitle="Let's build something cool together"
        />

        <div className="grid gap-8 md:grid-cols-2">
          {/* Contact cards */}
          <div className="space-y-4">
            {contactItems.map(({ label, value, href, icon: Icon, gradient }, i) => {
              const Tag = href ? motion.a : motion.div;
              return (
                <Tag
                  key={label}
                  href={href || undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  whileHover={href ? { x: 6 } : {}}
                  className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-lg hover:shadow-gray-200/50 dark:border-gray-700 dark:bg-gray-800 dark:hover:shadow-gray-900/50"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg`}
                  >
                    <Icon size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider dark:text-gray-500">
                      {label}
                    </p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      {value}
                    </p>
                  </div>
                  {href && (
                    <ArrowUpRight size={16} className="text-gray-300 dark:text-gray-600" />
                  )}
                </Tag>
              );
            })}
          </div>

          {/* CTA card with gradient */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-700 p-8 text-center text-white shadow-2xl shadow-violet-500/20"
          >
            {/* Background pattern */}
            <div
              className="pointer-events-none absolute inset-0 opacity-10"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />

            <div className="relative">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                <Send size={28} />
              </div>
              <h3 className="text-2xl font-black">Let&apos;s Connect!</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Got a project idea, a collaboration opportunity, or just want to
                talk code and football? I&apos;m always up for a chat.
              </p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-violet-700 shadow-lg transition-all hover:shadow-xl hover:brightness-95"
              >
                <Mail size={16} /> Send an Email
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
