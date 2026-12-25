import Link from "next/link";

// By default, ye ek SERVER COMPONENT hai!
// Browser ko is component ka extra JS nahi bhejna padta.
const units = [
  {
    unit: "Unit I",
    title: "Fundamentals & Routing",
    hinglish: "App Router, File-based Routing, Layouts, Loading & Error UI",
    href: "/labs/unit-1",
    status: "Live Practice Ready",
    active: true,
  },
  {
    unit: "Unit II",
    title: "Rendering & Data Fetching",
    hinglish: "SSR, SSG, ISR, CSR, Server vs Client Components, Caching",
    href: null,
    status: "Study Notes Ready (notes/unit-02...)",
    active: false,
  },
  {
    unit: "Unit III",
    title: "REST APIs & Server Actions",
    hinglish: "Route Handlers, HTTP Methods, Forms, Validation, Optimistic UI",
    href: null,
    status: "Study Notes Ready (notes/unit-03...)",
    active: false,
  },
  {
    unit: "Unit IV",
    title: "Auth & Database (ORM)",
    hinglish: "Sessions, Protected Routes, RBAC, ORM CRUD, .env Variables",
    href: null,
    status: "Study Notes Ready (notes/unit-04...)",
    active: false,
  },
  {
    unit: "Unit V",
    title: "Performance, SEO & Deployment",
    hinglish: "next/image, Metadata API, Lazy Loading, Build & Monitoring",
    href: null,
    status: "Study Notes Ready (notes/unit-05...)",
    active: false,
  },
  {
    unit: "Unit VI",
    title: "Advanced & Industry Practices",
    hinglish: "Parallel Routes, Proxy (proxy.js), Intercepting Routes, Edge, Testing",
    href: null,
    status: "Study Notes Ready (notes/unit-06...)",
    active: false,
  },
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
        <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          INT257 • Modern Web Application Development
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          Next.js App Router — Study & Practice Portal
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
          Ye aapka live practice playground hai!{" "}
          <strong className="text-slate-800">Simple English + Hinglish</strong>{" "}
          me notes padho aur har concept ko yahin browser aur code me live
          test karke dekho.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/labs/unit-1"
            className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Start Unit 1 Live Lab →
          </Link>
          <Link
            href="/labs/unit-1/dashboard"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Try Nested Layout Demo
          </Link>
        </div>
      </section>

      {/* Syllabus Units Grid */}
      <section>
        <h2 className="text-xl font-bold text-slate-900">
          Course Syllabus Roadmap (Units I – VI)
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Har unit ke detailed notes{" "}
          <code className="rounded bg-slate-200 px-1.5 py-0.5 text-xs">
            INT257-NextJS-Study/notes/
          </code>{" "}
          folder me hain. Unit 1 ke live demos abhi active hain!
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {units.map((u) => (
            <div
              key={u.unit}
              className={`flex flex-col justify-between rounded-xl border p-5 ${
                u.active
                  ? "border-blue-200 bg-white shadow-sm"
                  : "border-slate-200 bg-slate-50/70"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    {u.unit}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      u.active
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {u.active ? "Interactive Lab" : "Notes Ready"}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">
                  {u.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{u.hinglish}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100">
                {u.href ? (
                  <Link
                    href={u.href}
                    className="text-sm font-semibold text-blue-600 hover:underline"
                  >
                    Open {u.unit} Playground →
                  </Link>
                ) : (
                  <span className="text-xs text-slate-500">{u.status}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
