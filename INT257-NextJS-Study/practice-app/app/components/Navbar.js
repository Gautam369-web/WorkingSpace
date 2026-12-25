"use client";

// "use client" isliye lagaya kyunki hum usePathname() hook use kar rahe hain
// taaki active route highlight ho sake!
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/labs/unit-1", label: "Unit 1 Lab" },
  { href: "/labs/unit-1/dashboard", label: "Nested Layout" },
  { href: "/labs/unit-1/topics/app-router", label: "Dynamic Route" },
  { href: "/labs/unit-1/slow-demo", label: "Loading UI" },
  { href: "/labs/unit-1/error-demo", label: "Error UI" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
          <span className="rounded-md bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white">
            INT257
          </span>
          <span>Next.js Study Lab</span>
        </Link>

        <nav className="flex flex-wrap items-center gap-1.5 text-sm">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-1.5 font-medium transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
