"use client";

import { useState } from "react";

// Ye component dashboard/layout.js ke andar rehta hai!
// Jab aap Overview se Settings page par jaoge, ye count RESET NAHI HOGA —
// kyunki Next.js me Layouts navigation par re-mount nahi hote!
export default function SidebarCounter() {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-3">
      <p className="text-xs font-semibold text-blue-900">
        Layout State Test (Hinglish Trick)
      </p>
      <p className="mt-1 text-xs text-blue-700">
        Is button ko 2-3 baar click karo, phir Overview ↔ Settings switch karo.
        Count reset nahi hoga!
      </p>
      <button
        type="button"
        onClick={() => setClicks((c) => c + 1)}
        className="mt-2 w-full rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
      >
        Sidebar Clicks: {clicks}
      </button>
    </div>
  );
}
