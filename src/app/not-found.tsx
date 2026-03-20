import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Page not found</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">
        The property or page you’re looking for doesn’t exist.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block touch-target px-5 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-medium"
      >
        Go home
      </Link>
    </div>
  );
}
