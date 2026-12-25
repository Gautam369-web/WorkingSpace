import Link from "next/link";

// Custom 404 Page: Jab koi invalid URL khole (jaise /xyz-invalid),
// ya code me notFound() call ho, tab ye page automatically dikhta hai!
export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-amber-200 bg-white p-8 text-center shadow-sm">
      <p className="text-sm font-bold uppercase tracking-widest text-amber-600">
        404 • Not Found
      </p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">
        Oops! Ye Page Exist Nahi Karta
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        App Router me kisi URL par tabhi page khulta hai jab us folder me{" "}
        <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
          page.js
        </code>{" "}
        file bani ho!
      </p>
      <Link
        href="/"
        className="mt-5 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Go Back Home
      </Link>
    </div>
  );
}
