/**
 * SectionHeading.jsx — Bold section heading with gradient accent line.
 */
export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-12 text-center">
      <h2 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-gray-500 dark:text-gray-400 sm:text-lg">
          {subtitle}
        </p>
      )}
      <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500" />
    </div>
  );
}
