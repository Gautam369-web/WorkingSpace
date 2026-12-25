import Link from "next/link";

const experiments = [
  {
    title: "1. File-Based & Nested Routes + Nested Layout",
    file: "app/labs/unit-1/dashboard/layout.js",
    desc: "Dekho kaise ek shared Sidebar layout ke andar Overview aur Settings pages switch hote hain bina sidebar state reset hue!",
    href: "/labs/unit-1/dashboard",
    cta: "Open Nested Dashboard",
  },
  {
    title: "2. Dynamic Routes ([slug]) + useRouter()",
    file: "app/labs/unit-1/topics/[slug]/page.js",
    desc: "Ek hi file se alag-alag URLs handle karo (/topics/app-router, /topics/layouts, ya koi bhi custom slug) using await params.",
    href: "/labs/unit-1/topics/app-router",
    cta: "Open Dynamic Route",
  },
  {
    title: "3. Automatic Loading UI (loading.js)",
    file: "app/labs/unit-1/slow-demo/loading.js",
    desc: "Server page 1.5 sec wait karega — tab tak Next.js automatically loading.js skeleton dikhayega!",
    href: "/labs/unit-1/slow-demo",
    cta: "Trigger Loading UI",
  },
  {
    title: "4. Error Boundary UI (error.js + retry)",
    file: "app/labs/unit-1/error-demo/error.js",
    desc: "Component me intentional error throw karke dekho kaise poora app crash hone se bachta hai aur retry() se recover hota hai!",
    href: "/labs/unit-1/error-demo",
    cta: "Open Error Demo",
  },
  {
    title: "5. Custom 404 Page (not-found.js)",
    file: "app/not-found.js",
    desc: "Kisi aise URL par jaakar dekho jahan koi page.js nahi hai!",
    href: "/labs/unit-1/ye-route-nahi-hai",
    cta: "Test 404 Page",
  },
];

export default function Unit1LabPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
          Unit I Playground • Practicals 1 & 2
        </span>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          Fundamentals, App Router & Navigation
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Har card ek real Next.js 16 concept dikhata hai. Click karke live
          output dekho, aur phir uska code{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
            practice-app/app/labs/unit-1/
          </code>{" "}
          folder me khol kar padho!
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {experiments.map((exp) => (
          <div
            key={exp.title}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                {exp.title}
              </h2>
              <p className="mt-1 font-mono text-xs text-blue-700 bg-blue-50 inline-block rounded px-2 py-0.5">
                {exp.file}
              </p>
              <p className="mt-2.5 text-sm text-slate-600">{exp.desc}</p>
            </div>
            <div className="mt-4">
              <Link
                href={exp.href}
                className="inline-block rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-700"
              >
                {exp.cta} →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
