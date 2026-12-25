import { Suspense } from "react";
import Link from "next/link";
import CrashTrigger from "./CrashTrigger";

async function ServerCrashChecker({ searchParams }) {
  const params = await searchParams;
  if (params?.crash === "true") {
    throw new Error("Simulated server crash via ?crash=true!");
  }
  return null;
}

export default function ErrorDemoPage({ searchParams }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
      <Suspense fallback={null}>
        <ServerCrashChecker searchParams={searchParams} />
      </Suspense>

      <span className="inline-block rounded bg-rose-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-rose-800">
        app/labs/unit-1/error-demo/page.js
      </span>
      <h1 className="text-2xl font-bold text-slate-900">
        Error Boundary Demo (error.js)
      </h1>
      <p className="text-sm text-slate-600">
        Next.js me jab kisi route ke andar error aata hai, toh{" "}
        <code className="font-mono text-xs">error.js</code> poori website ko
        crash hone se bachata hai. Neeche dono buttons se test karo:
      </p>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <CrashTrigger />
        <Link
          href="/labs/unit-1/error-demo?crash=true"
          className="rounded-lg border border-rose-300 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-800 hover:bg-rose-100"
        >
          Trigger Server Error (?crash=true)
        </Link>
      </div>
    </div>
  );
}
