import Link from "next/link";
import { connection } from "next/server";

// Next.js 16 me connection() call karne se ye component har request par
// server par dynamically render hota hai (and loading.js Suspense dikhata hai!)
async function simulateSlowFetch() {
  await connection();
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" });
}

export default async function SlowDemoPage() {
  const loadedAt = await simulateSlowFetch();

  return (
    <div className="rounded-xl border border-emerald-200 bg-white p-6 space-y-3">
      <span className="inline-block rounded bg-emerald-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-800">
        app/labs/unit-1/slow-demo/page.js
      </span>
      <h1 className="text-2xl font-bold text-slate-900">
        Slow Server Page Loaded!
      </h1>
      <p className="text-sm text-slate-600">
        Is page ne server par <strong>1.5 seconds</strong> wait kiya — us
        dauraan Next.js ne bina kisi <code className="font-mono">useState</code>{" "}
        ke automatically <code className="font-mono">loading.js</code> skeleton
        dikhaya!
      </p>
      <p className="rounded-lg bg-slate-100 px-3 py-2 font-mono text-xs text-slate-700">
        Server Response Time (IST): {loadedAt}
      </p>
      <div>
        <Link
          href="/labs/unit-1"
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          ← Back to Unit 1 Lab (phir se click karke loading state dekho)
        </Link>
      </div>
    </div>
  );
}
