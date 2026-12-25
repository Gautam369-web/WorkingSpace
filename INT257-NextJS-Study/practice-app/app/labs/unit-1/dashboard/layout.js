import Link from "next/link";
import SidebarCounter from "./SidebarCounter";

// Nested Layout: Ye sirf /labs/unit-1/dashboard aur uske andar ke sub-routes
// (jaise /dashboard/settings) ko wrap karta hai!
export default function DashboardLayout({ children }) {
  return (
    <div className="grid gap-6 md:grid-cols-[240px_1fr]">
      <aside className="rounded-xl border border-slate-200 bg-white p-4 self-start">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Dashboard Sidebar
        </p>
        <nav className="mt-3 flex flex-col gap-1.5 text-sm">
          <Link
            href="/labs/unit-1/dashboard"
            className="rounded-lg px-3 py-2 font-medium text-slate-700 hover:bg-slate-100"
          >
            Overview (/dashboard)
          </Link>
          <Link
            href="/labs/unit-1/dashboard/settings"
            className="rounded-lg px-3 py-2 font-medium text-slate-700 hover:bg-slate-100"
          >
            Settings (/dashboard/settings)
          </Link>
        </nav>

        <SidebarCounter />
      </aside>

      <section className="rounded-xl border border-slate-200 bg-white p-6">
        {children}
      </section>
    </div>
  );
}
