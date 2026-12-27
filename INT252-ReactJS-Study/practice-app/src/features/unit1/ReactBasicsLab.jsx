import { useState } from "react";

// Unit I — Practical 2: JSX Expressions, Declarative UI & Virtual DOM Reconciliation
export default function ReactBasicsLab() {
  const [isDeclarativeOpen, setIsDeclarativeOpen] = useState(true);
  const [items, setItems] = useState(["JSX Syntax", "Vite HMR", "Virtual DOM"]);
  // Pure render rule: impure new Date() ko render ke bajay lazy useState() me initialize karo!
  const [greeting] = useState(() =>
    new Date().getHours() < 12 ? "Good Morning" : "Good Evening"
  );

  function reverseOrder() {
    // Immutable reverse: `[...items].reverse()` creates a new array reference!
    setItems((prev) => [...prev].reverse());
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
      <div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          Unit I • Practical 2
        </span>
        <h2 className="mt-2 text-xl font-bold text-slate-900">
          JSX Expressions, Declarative UI & Reconciliation
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          JSX ke andar curly braces <code className="font-mono text-xs">{"{ }"}</code>{" "}
          se koi bhi JavaScript expression run hota hai — jaise:{" "}
          <strong className="text-blue-700">{greeting}!</strong>
        </p>
      </div>

      {/* Declarative Toggle Demo */}
      <div className="rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-800">
            Declarative UI Toggle (<code className="font-mono text-xs">UI = f(state)</code>)
          </p>
          <button
            type="button"
            onClick={() => setIsDeclarativeOpen((open) => !open)}
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700"
          >
            {isDeclarativeOpen ? "Hide Explanation" : "Show Explanation"}
          </button>
        </div>

        {isDeclarativeOpen && (
          <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-900">
            React me hum DOM ko manually <code className="font-mono text-xs">element.style.display = "none"</code>{" "}
            nahi bolte — hum sirf <code className="font-mono text-xs">isDeclarativeOpen</code> state toggle karte hain,
            aur React Virtual DOM compare karke screen update kar deta hai!
          </p>
        )}
      </div>

      {/* Reconciliation & key Prop Demo */}
      <div className="rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-slate-800">
            Virtual DOM Key Tracking Demo
          </p>
          <button
            type="button"
            onClick={reverseOrder}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Reverse List Order
          </button>
        </div>
        <ul className="space-y-1.5 text-sm">
          {items.map((topic) => (
            <li
              key={topic}
              className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2"
            >
              <span>{topic}</span>
              <code className="text-xs text-slate-500">key="{topic}"</code>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
