"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// Programmatic Navigation Demo using useRouter() from "next/navigation"
export default function ProgrammaticNav() {
  const router = useRouter();
  const [customSlug, setCustomSlug] = useState("");

  function handleNavigate(e) {
    e.preventDefault();
    const cleaned = customSlug.trim().toLowerCase().replace(/\s+/g, "-");
    if (!cleaned) return;
    router.push(`/labs/unit-1/topics/${encodeURIComponent(cleaned)}`);
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
      <p className="text-sm font-semibold text-slate-800">
        Try Custom Dynamic URL using <code className="font-mono text-xs">useRouter().push()</code>
      </p>
      <form onSubmit={handleNavigate} className="flex flex-wrap gap-2">
        <input
          type="text"
          value={customSlug}
          onChange={(e) => setCustomSlug(e.target.value)}
          placeholder="Type any topic name (e.g. server-actions)"
          className="flex-1 min-w-[220px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Go with router.push()
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          ← router.back()
        </button>
      </form>
    </div>
  );
}
