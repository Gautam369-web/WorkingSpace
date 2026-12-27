# Unit VI: Advanced Next.js & Industry Practices (Visual Notes)

> **CO6**

```mermaid
flowchart LR
  REQ["Incoming Request"] --> PX["proxy.js (Guard / i18n)"]
  PX --> L["Layout: children + @slots"]
  L --> DAL["DAL (Auth + DB + server-only)"]
```

---

## Part A: Advanced Next.js Features

### 1. Parallel Routes (`@slot` Folders)
- **EN:** Render 2+ independent panels simultaneously in one layout — separate `loading.js` & `error.js`!
- **Hinglish:** Ek dashboard par 2 alag TV (`@team`, `@analytics`). URL me `@slot` nahi dikhta!
```text
app/dashboard/
├── layout.js     # props: { children, team, analytics }
├── @team/        # page.js + default.js (hard-reload fallback!)
└── @analytics/   # page.js + default.js
```

### 2. Proxy (`proxy.js` — Renamed from `middleware.js` in Next.js 16!)
- **EN:** Runs before routes render to redirect, rewrite, inspect cookies, or add headers.
- **Hinglish:** Building ke main gate par **Security Guard** — bina pass `/admin` se `/login` bhej do!
```js
// proxy.js (at project root)
export function proxy(req) {
  if (req.nextUrl.pathname.startsWith("/admin") && !req.cookies.get("session"))
    return NextResponse.redirect(new URL("/login", req.url));
  return NextResponse.next();
}
export const config = { matcher: ["/admin/:path*"] }; // skip _next/static assets!
```

### 3. Intercepting Routes (`(.)`, `(..)`, `(...)`)
- **EN:** Soft click opens route as a **Modal** inside current view; refresh/direct URL opens **full page**!
- **Hinglish:** Instagram photo click = Modal popup, URL refresh = poora dedicated page!
- **Prefixes (count route segments, NOT `@slots`):** `(.)` same level • `(..)` 1 up • `(..)(..)` 2 up • `(...)` from root `app/`.
- **Pattern:** Combine `@modal/default.js` + `@modal/(..)photo/[id]/page.js` with `app/photo/[id]/page.js`.

### 4. Edge Runtime vs Node.js Runtime
| Feature | Node.js (Default) | Edge (V8 Isolate Sandbox) |
| :--- | :--- | :--- |
| **APIs** | Full (`fs`, `crypto`, TCP DBs) | Web Standard only (no `fs`/TCP!) |
| **Cold Start** | Moderate | Ultra-fast (global CDN) |
*(Next.js 16 Note: Route-level `export const runtime = "edge"` is **deprecated** — Node.js is default; `proxy.js` handles lightweight edge routing.)*

### 5. Internationalization (i18n — Multi-Language)
1. `proxy.js` reads `Accept-Language` header → redirects `/about` to `/en/about` or `/hi/about`.
2. Move pages under `app/[lang]/page.js`.
3. Load JSON dictionaries (`dictionaries/en.json`, `hi.json`) on server (0 KB client bloat!).

---

## Part B: Industry Practices

### 1. Scalable Architecture
- **Route Groups `(marketing)`, `(dashboard)`:** Organize layouts without changing URLs.
- **Private Folders `_components/`:** Colocated helpers ignored by router.
- **DAL (Data Access Layer — `lib/dal/`):** Central module checking Auth + DB query + returning safe **DTO** fields (no password hashes!).

### 2. Component Organization
1. Keep `"use client"` small & at the leaves.
2. Pass Server Components inside Client wrappers via `children`.
3. Colocate page-only code; keep shared UI in `components/ui/`.
4. Avoid giant `index.js` barrel files (hurts tree-shaking speed).

### 3. Security Best Practices
- **`import "server-only"`** in `lib/db.js` & `lib/dal/*` (build fails if imported in Client!).
- Verify Auth + Ownership + Zod in EVERY Action & Route Handler.
- Keep secrets out of `NEXT_PUBLIC_` and Git; avoid raw `dangerouslySetInnerHTML`.
- **Headers (`next.config.mjs`):** `X-Frame-Options: DENY` (anti-clickjacking) • `X-Content-Type-Options: nosniff` • **CSP** (block untrusted scripts).

### 4. Testing Pyramid

| Level | Tool | Tests |
| :--- | :--- | :--- |
| **Unit** | **Vitest** / Jest | Pure helpers, Zod validators |
| **Component** | **Vitest + RTL** | Client buttons, forms, states |
| **E2E** | **Playwright** / Cypress | Real headless browser (full async Server Component + Action flows!) |

---

## Common Traps (1 Glance)

| Mistake | Fix |
| :--- | :--- |
| Missing `default.js` in `@slot` | Hard reload returns 404 without it |
| No `matcher` in `proxy.js` | Intercepts CSS/JS files & breaks styling |
| Counting `@modal` in `(..)` path | Slots are NOT URL segments |
| Importing DB client in Client Component | Protect with `import "server-only"` |

## Quick Viva Check

| Question | Short Answer |
| :--- | :--- |
| What replaced `middleware.js` in Next 16? | `proxy.js` (`export function proxy(req)`). |
| Redirect vs Rewrite? | Redirect changes browser URL (`307/308`); Rewrite keeps URL & swaps content internally. |
| Why use a DAL? | Centralizes auth, ownership, DB calls, and safe DTO filtering. |
| Why Playwright for App Router? | Tests full async Server Components & Server Actions in a real browser. |
