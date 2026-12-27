# Unit I: Fundamentals & App Router (Visual Notes)

> **CO1** • **Practicals:** P1 & P2

```mermaid
flowchart LR
  F["app/ Folder"] --> P["page.js = Public URL"]
  L["layout.js = Shared Cover"] --> P
  P --> LD["loading.js (Wait UI)"]
  P --> ER["error.js (Crash UI)"]
  P --> NF["not-found.js (404)"]
```

---

## Part A: Fundamentals of Next.js

### 1. What & Key Features
- **EN:** Full-stack React framework by Vercel — App Router, Server Components, SSR/SSG/ISR/CSR, APIs, Server Actions, `next/image`, `next/font`, Turbopack bundler.
- **Hinglish:** Ek hi project me frontend + backend + fast routing + strong SEO!

### 2. Project Structure (`npx create-next-app@latest`)

```text
my-app/
├── app/             # All routes & layouts live here
│   ├── layout.js    # Root wrapper (<html> + <body>)
│   └── page.js      # Home page -> "/"
├── public/          # Static files -> "/logo.png" (NO "/public"!)
├── next.config.mjs  # Next.js settings (image domains, output)
├── package.json     # Scripts: dev, build, start, lint
└── .gitignore       # Ignores node_modules/, .next/, .env*
```

### 3. App Router Reserved Filenames

| File | Job | `"use client"`? |
| :--- | :--- | :---: |
| `page.js` | Makes URL accessible (unique UI) | No |
| `layout.js` | Shared wrapper, preserves state | No |
| `template.js` | Wrapper that resets state every click | No |
| `loading.js` | Auto `<Suspense>` loading skeleton | No |
| `error.js` | Segment error boundary (`{ error, retry }`) | **YES** |
| `global-error.js` | Catches Root `layout.js` crash (needs `<html><body>`) | **YES** |
| `not-found.js` | Custom 404 UI | No |
| `route.js` | Backend REST API (NO `page.js` in same folder!) | Server only |

### 4. Development Workflow
`npm run dev` (Fast Refresh edit) → `npm run lint` (check rules) → `npm run build` (optimize → `.next/`) → `npm run start` (run prod).

---

## Part B: Routing & Navigation

### 1. Routing Patterns

| Folder | Browser URL | Note |
| :--- | :--- | :--- |
| `app/about/page.js` | `/about` | Folder + `page.js` = URL! |
| `app/about/Card.js` | *(404 — Private!)* | Safe helper colocation |
| `app/(auth)/login/page.js` | `/login` | `(group)` skipped from URL! |
| `app/dashboard/_ui/Box.js` | *(404 — Private!)* | `_folder` ignored by router |
| `app/dashboard/settings/page.js` | `/dashboard/settings` | Nested route |
| `app/courses/[id]/page.js` | `/courses/42` | Dynamic param |
| `app/docs/[...slug]/page.js` | `/docs/a/b` *(not `/docs`)* | Catch-all |
| `app/docs/[[...slug]]/page.js` | `/docs`, `/docs/a/b` | Optional catch-all |

### 2. Next.js 15/16 Rule: `params` Is a Promise!
```jsx
async function Course({ params }) {
  const { id } = await params; // MUST await! (Wrap in <Suspense> with Cache Components)
  return <h1>Course {id}</h1>;
}
```

### 3. Layouts (`layout.js`) vs Templates (`template.js`)
- **`layout.js`:** Notebook ka **cover** — stays mounted, keeps input/counter state!
- **`template.js`:** Remounts fresh on every navigation (resets state/animations).

### 4. Navigation (4 Ways)

| Tool | Where | Use For |
| :--- | :--- | :--- |
| **`<Link href="/x">`** | Any | Soft nav + background prefetch (use 90%!) |
| **`useRouter()`** (`next/navigation`) | Client | `router.push()`, `replace()`, `back()`, `refresh()` |
| **`usePathname()`** | Client | Highlight active nav link (wrap in `<Suspense>` w/ PP) |
| **`redirect("/login")`** | Server | Instant server-side redirect |

### 5. Loading, Error & Not-Found UI
- **`loading.js`:** Instant skeleton while Server Component waits (interruptible nav!).
- **`error.js`:** `"use client"` — catches crashes without breaking Navbar; Next.js 16 prefers `retry()` (over `reset()`).
- **`notFound()`:** Call inside `page.js` to show nearest `not-found.js` (HTTP 404).

---

## Common Traps (1 Glance)

| Mistake | Fix |
| :--- | :--- |
| Writing `params.id` without `await` | `const { id } = await params;` |
| `error.js` missing `"use client"` | Add `"use client";` on line 1 |
| `<html><body>` in nested layout | Only in Root `app/layout.js` |
| `useRouter` from `next/router` | Import from `next/navigation` |
| `page.js` + `route.js` in same folder | Put APIs under `app/api/...` |

## Quick Viva Check

| Question | Short Answer |
| :--- | :--- |
| Which file makes a route public? | `page.js` (folders without it stay private). |
| Why `"use client"` in `error.js`? | React Error Boundaries & `retry()` button run on client. |
| `<Link>` vs `<a>`? | `<Link>` skips full reload and prefetches in background. |
| Why `global-error.js` needs `<html><body>`? | It replaces Root `layout.js` when root crashes. |
