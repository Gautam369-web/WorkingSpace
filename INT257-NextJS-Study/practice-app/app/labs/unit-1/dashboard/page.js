export default function DashboardOverviewPage() {
  return (
    <div className="space-y-3">
      <span className="inline-block rounded bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
        app/labs/unit-1/dashboard/page.js
      </span>
      <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
      <p className="text-sm leading-relaxed text-slate-600">
        Ye content <strong>Nested Layout</strong> ke{" "}
        <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">
          {"{children}"}
        </code>{" "}
        slot ke andar render ho raha hai. Left sidebar{" "}
        <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">
          dashboard/layout.js
        </code>{" "}
        se aa raha hai, aur top Navbar{" "}
        <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">
          app/layout.js
        </code>{" "}
        se!
      </p>
    </div>
  );
}
