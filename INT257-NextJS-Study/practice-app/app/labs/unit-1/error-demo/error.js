"use client"; // Error boundaries MUST be Client Components!

import Link from "next/link";

export default function ErrorBoundary({ error, retry }) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-6 space-y-4">
      <span className="inline-block rounded bg-red-200 px-2.5 py-0.5 font-mono text-xs font-semibold text-red-900">
        app/labs/unit-1/error-demo/error.js
      </span>
      <h1 className="text-xl font-bold text-red-900">
        Error Caught Safely by error.js!
      </h1>
      <p className="text-sm text-red-800">
        Message:{" "}
        <code className="rounded bg-white px-2 py-0.5 font-mono text-xs">
          {error instanceof Error ? error.message : "Unexpected error"}
        </code>
      </p>
      <p className="text-xs text-red-700">
        Notice: Upar ka Navbar aur Footer bilkul safe hain! Sirf is route
        segment ki jagah ye fallback UI aaya hai.
      </p>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
        >
          Try Again (retry())
        </button>
        <Link
          href="/labs/unit-1/error-demo"
          className="rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-800 hover:bg-red-100"
        >
          Reset URL to Safe Mode
        </Link>
      </div>
    </div>
  );
}
