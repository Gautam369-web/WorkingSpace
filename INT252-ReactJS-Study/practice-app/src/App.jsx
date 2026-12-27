import UnitOverviewCard from "./components/UnitOverviewCard";
import JsRefresherLab from "./features/unit1/JsRefresherLab";
import ReactBasicsLab from "./features/unit1/ReactBasicsLab";

const syllabusUnits = [
  {
    unit: "Unit I",
    title: "JS Refresher & React Tooling",
    topics: "ES6+, Immutability, Shallow/Deep Copy, Vite, JSX, Virtual DOM",
    status: "Live Below",
    active: true,
  },
  {
    unit: "Unit II",
    title: "Component Design & Styling",
    topics: "Props, Composition, Lifting State, Tailwind CSS, Accessibility",
    status: "Book Notes Ready",
    active: false,
  },
  {
    unit: "Unit III",
    title: "States, Events & Hooks",
    topics: "useState Batching, useEffect Cleanup, useMemo, useCallback, Custom Hooks",
    status: "Book Notes Ready",
    active: false,
  },
  {
    unit: "Unit IV",
    title: "Forms & Zod Validation",
    topics: "Controlled/Uncontrolled Forms, Accessibility, Zod Schema Validation",
    status: "Book Notes Ready",
    active: false,
  },
  {
    unit: "Unit V",
    title: "APIs, React Query & Routing",
    topics: "Fetch/Axios, TanStack Query, React Router, Nested/Protected Routes",
    status: "Book Notes Ready",
    active: false,
  },
  {
    unit: "Unit VI",
    title: "Global State & Deployment",
    topics: "Context API, Redux Toolkit, Zustand, DevTools Profiler, Vite Deploy",
    status: "Book Notes Ready",
    active: false,
  },
];

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2.5">
            <span className="rounded-md bg-blue-600 px-2.5 py-1 text-xs font-bold text-white">
              INT252
            </span>
            <h1 className="text-lg font-bold text-slate-900">
              ReactJS Study & Practice Lab (Vite + Tailwind)
            </h1>
          </div>
          <span className="text-xs font-medium text-slate-500">
            Session 2026-27
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-8 px-4 py-8">
        <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Welcome to INT252 Hands-On Practice!
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Ye app <strong>Feature-Based Folder Structure</strong> follow karta
            hai (<code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">src/features/unit1/</code>).
            Neeche Unit I ke dono interactive labs run karein, aur{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">INT252-ReactJS-Study/notes/</code>{" "}
            se poori book padhein!
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {syllabusUnits.map((u) => (
              <UnitOverviewCard key={u.unit} {...u} />
            ))}
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <JsRefresherLab />
          <ReactBasicsLab />
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        INT252: Web App Development with ReactJS • Simple English + Hinglish Study Hub
      </footer>
    </div>
  );
}
