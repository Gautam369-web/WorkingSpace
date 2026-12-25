"use client";

import { useState } from "react";

// Client-side intentional error trigger taaki retry() click karte hi
// state reset hokar recovery live dikh sake!
export default function CrashTrigger() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error("Simulated component crash! Click Try Again to recover.");
  }

  return (
    <button
      type="button"
      onClick={() => setShouldCrash(true)}
      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
    >
      Trigger Component Error
    </button>
  );
}
