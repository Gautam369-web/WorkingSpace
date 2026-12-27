// Reusable Presentational Component (Unit II concept preview!)
export default function UnitOverviewCard({ unit, title, topics, status, active }) {
  return (
    <div
      className={`flex flex-col justify-between rounded-xl border p-4 ${
        active ? "border-blue-200 bg-white shadow-sm" : "border-slate-200 bg-slate-50/70"
      }`}
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            {unit}
          </span>
          <span
            className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
              active ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
            }`}
          >
            {status}
          </span>
        </div>
        <h3 className="mt-2 text-base font-semibold text-slate-900">{title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">{topics}</p>
      </div>
    </div>
  );
}
