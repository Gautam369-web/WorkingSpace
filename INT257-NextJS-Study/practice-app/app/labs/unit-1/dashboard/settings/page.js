export default function DashboardSettingsPage() {
  return (
    <div className="space-y-3">
      <span className="inline-block rounded bg-purple-100 px-2 py-0.5 text-xs font-semibold text-purple-800">
        app/labs/unit-1/dashboard/settings/page.js
      </span>
      <h1 className="text-2xl font-bold text-slate-900">Dashboard Settings</h1>
      <p className="text-sm leading-relaxed text-slate-600">
        Notice kiya? Jab aap Overview se Settings par aaye:
      </p>
      <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
        <li>Page reload nahi hua (<code className="font-mono text-xs">&lt;Link&gt;</code> fast navigation).</li>
        <li>Left sidebar ka click counter wahi raha (Layout state preserved!).</li>
        <li>Sirf ye right side wala <code className="font-mono text-xs">{"{children}"}</code> area change hua!</li>
      </ul>
    </div>
  );
}
