import { redirect } from "next/navigation";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const nav = [
  { href: "/dashboard", label: "My listings" },
  { href: "/dashboard/properties/new", label: "Add property" },
];

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard");
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex">
      <aside className="w-56 shrink-0 border-r border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
        <div className="sticky top-0 py-6 px-4">
          <Link
            href="/"
            className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 mb-6 inline-block"
          >
            ← Back to site
          </Link>
          <h2 className="text-sm font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-3 mb-4">
            My account
          </h2>
          <nav className="space-y-0.5">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-primary-600 dark:hover:text-primary-400"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="mt-6 px-3 text-xs text-slate-500 dark:text-slate-400 truncate" title={session.user.email}>
            {session.user.email}
          </p>
        </div>
      </aside>
      <main className="flex-1 min-w-0">
        <div className="border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-6 py-4">
          <h1 className="text-lg font-semibold text-slate-900 dark:text-white">
            My listings
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Add, edit, or remove your properties
          </p>
        </div>
        <div className="p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
