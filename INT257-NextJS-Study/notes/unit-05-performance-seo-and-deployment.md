# Unit V: Performance, SEO & Deployment (Visual Notes)

> **CO5** • **Practicals:** P9 & P10

```mermaid
flowchart LR
  OPT["next/image + next/font + next/dynamic"] --> CWV["Fast LCP / INP / CLS"]
  META["Metadata + sitemap + robots"] --> SEO["Google SEO"]
  CWV --> B["npm run build"]
  SEO --> B
  B --> DEP["Vercel / Docker -> Live + Monitor"]
```

---

## Part A: Performance & SEO

### 1. Image & Font Optimization
- **`<Image />` (`next/image`):** Auto WebP/AVIF compression, responsive resize, lazy-loading, zero layout jump (`width`/`height` or `fill`).
  - Add **`priority`** ONLY on above-the-fold hero image!
  - External URLs require `images: { remotePatterns: [...] }` in `next.config.mjs`.
- **`next/font`:** Self-hosts fonts at build time → zero external flash (**FOUT**) & zero CLS!

### 2. Metadata API & SEO
```jsx
// Static (app/layout.js) — template wraps child titles automatically!
export const metadata = {
  title: { default: "INT257", template: "%s | INT257" },
  description: "Next.js study portal.",
};
// Dynamic (app/courses/[id]/page.js):
export async function generateMetadata({ params }) {
  const { id } = await params;
  return { title: `Course ${id}` };
}
```
- **`app/robots.js`:** Tells crawlers which routes to allow/block.
- **`app/sitemap.js`:** Lists public URLs for Google indexing.
- **SEO Basics:** Pre-rendered HTML (SSR/SSG) + Semantic tags (`<main>`, `<h1>`) + JSON-LD rich snippets.

### 3. Code Splitting & Lazy Loading
- **Automatic:** Next.js splits JS bundle per route (`/about` never downloads `/admin` charts!).
- **Manual (`next/dynamic`):** Load heavy widgets (PDF viewer, editor, chart) only when clicked:
```jsx
const Editor = dynamic(() => import("./Editor"), { loading: () => <p>Loading...</p>, ssr: false });
```

### 4. Core Web Vitals (Google Speed Scores)

| Metric | Measures | Target | Next.js Fix |
| :--- | :--- | :---: | :--- |
| **LCP** | Main content load time | `< 2.5s` | SSG/ISR, `<Image priority />` |
| **INP** | Click responsiveness | `< 200ms` | Server Components, `next/dynamic` |
| **CLS** | Visual jumpiness | `< 0.1` | `<Image width/height>`, `next/font` |

---

## Part B: Deployment, Monitoring & Logging

### 1. Build Symbols (`npm run build && npm run start`)

| Symbol | Meaning |
| :--- | :--- |
| `○` **Static** | Built once as HTML (fastest!) |
| `◐` **Partial Prerender** | Static shell + streamed `<Suspense>` |
| `ƒ` **Dynamic** | Rendered fresh per request |

*(Test speed on `npm run build && npm run start` — NOT `npm run dev`!)*

### 2. Env Config & Deployment Platforms
- **Local:** `.env.local` • **Production:** Set secrets in host dashboard (Vercel / Cloud Run / Docker `-e`).

| Platform | Config | Best For |
| :--- | :--- | :--- |
| **Vercel** | Zero-config (GitHub push) | Easiest; native ISR, CDN, Edge |
| **Docker / VPS** | `output: "standalone"` | Minimal self-contained `node server.js` |
| **Static Host** | `output: "export"` | Pure static sites (`out/`); no SSR/Actions |

### 3. Monitoring & Error Logging (Observability)
- **Web Vitals:** `useReportWebVitals((metric) => ...)` tracks real users' LCP/INP/CLS.
- **Audits & Traces:** Chrome Lighthouse (0–100) • OpenTelemetry (`@vercel/otel`).
- **Errors:** `error.js` + `global-error.js` (shows safe **`error.digest`** ID matching server logs — connect to **Sentry**!).
- **Startup Hook (`instrumentation.js` at root):** Export `register()` (init monitoring once) & `onRequestError(err, req, ctx)` (capture server errors).

---

## Common Traps (1 Glance)

| Mistake | Fix |
| :--- | :--- |
| `priority` on 20 images | Only on 1–2 above-the-fold hero images |
| External `<Image>` without `remotePatterns` | Add hostname in `next.config.mjs` |
| Benchmarking speed in `npm run dev` | Always run `npm run build && npm run start` |
| Forgetting `global-error.js` | Regular `error.js` can't catch Root layout crashes |

## Quick Viva Check

| Question | Short Answer |
| :--- | :--- |
| 4 `next/image` benefits? | WebP/AVIF, resizing, lazy loading, CLS prevention. |
| Static vs `generateMetadata`? | Fixed build-time object vs async per-route dynamic function. |
| What is `output: "standalone"`? | Small self-contained server folder ideal for Docker images. |
| Purpose of `error.digest`? | Safe hash ID to match generic client error with server logs. |
