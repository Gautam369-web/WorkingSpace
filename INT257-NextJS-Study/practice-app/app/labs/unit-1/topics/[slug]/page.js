import { Suspense } from "react";
import Link from "next/link";
import ProgrammaticNav from "./ProgrammaticNav";

const topicNotes = {
  "app-router": {
    title: "App Router",
    meaning:
      "app/ folder Next.js ka modern routing system hai jo React Server Components par bana hai.",
  },
  layouts: {
    title: "Layouts (layout.js)",
    meaning:
      "Shared UI wrapper jo navigation par re-render nahi hota aur apni state preserve rakhta hai.",
  },
  "dynamic-routes": {
    title: "Dynamic Routes ([slug])",
    meaning:
      "Square brackets wala folder URL se variable values capture karta hai, jaise product ID ya blog slug.",
  },
};

// Next.js 15/16 me params ek Promise hai -> isliye async component me await karte hain!
async function TopicDetails({ params }) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const info = topicNotes[decodedSlug];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
      <span className="inline-block rounded bg-indigo-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-indigo-800">
        app/labs/unit-1/topics/[slug]/page.js
      </span>
      <h1 className="text-2xl font-bold text-slate-900">
        Dynamic Route Slug:{" "}
        <code className="rounded bg-slate-100 px-2 py-0.5 font-mono text-blue-600">
          {decodedSlug}
        </code>
      </h1>

      {info ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
          <h2 className="font-semibold text-emerald-900">{info.title}</h2>
          <p className="mt-1 text-sm text-emerald-800">{info.meaning}</p>
        </div>
      ) : (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm text-amber-900">
            Dekha! Humne{" "}
            <code className="font-mono font-semibold">{decodedSlug}</code>{" "}
            naam ka koi folder nahi banaya, phir bhi{" "}
            <code className="font-mono">[slug]</code> ne ye URL catch kar
            liya!
          </p>
        </div>
      )}

      <div className="pt-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Quick Preset Slugs (&lt;Link&gt;)
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {Object.keys(topicNotes).map((key) => (
            <Link
              key={key}
              href={`/labs/unit-1/topics/${key}`}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-blue-400 hover:text-blue-600"
            >
              /topics/{key}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DynamicTopicPage({ params }) {
  return (
    <div className="space-y-6">
      <Suspense
        fallback={
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
            Loading dynamic route topic...
          </div>
        }
      >
        <TopicDetails params={params} />
      </Suspense>

      <ProgrammaticNav />
    </div>
  );
}
