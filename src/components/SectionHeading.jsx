/**
 * SectionHeading.jsx — Reusable heading component for each portfolio section.
 */
export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-12 text-center">
      <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-lg text-gray-500 dark:text-gray-400">
          {subtitle}
        </p>
      )}
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-indigo-500" />
    </div>
  );
}
