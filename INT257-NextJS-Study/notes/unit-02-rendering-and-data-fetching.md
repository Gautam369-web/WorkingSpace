# Unit II: Rendering & Data Fetching (Visual Notes)

> **CO2** • **Practicals:** P3 & P4

```mermaid
flowchart LR
  SSG["SSG: Build 1x (Fastest)"]
  ISR["ISR: Refresh Every N sec"]
  SSR["SSR: Fresh Every Visit"]
  CSR["CSR: Build in Browser"]
  SSG --> P["Choose Strategy"]
  ISR --> P
  SSR --> P
  CSR --> P
```

---

## Part A: Rendering Strategies (Restaurant Analogy!)

| Strategy | When HTML Builds | Analogy (Hinglish) | Best For |
| :--- | :--- | :--- | :--- |
| **SSG** *(Static)* | Once at `npm run build` | Subah 500 samosas ready (CDN, TTFB ≈ 0!) | Docs, About, Landing |
| **ISR** *(Incremental)* | Build + refresh every `N` sec | Har 10 min naya fresh batch | Blogs, News, Products |
| **SSR** *(Dynamic)* | Fresh on **every request** | Har customer ke liye oven-fresh pizza | Dashboard, Cart, Live |
| **CSR** *(Client)* | Inside user's browser | Box ghar pe aaya, khud assemble karo | Charts, Calculators |
| **PPR / Cache Components** | Static shell + streamed holes | Static plate + garam topping stream | Page + live user avatar |

*(Dynamic route SSG: export **`generateStaticParams()`** returning `[{ slug: "a" }]`.)*

---

## Part B: Data Fetching

### 1. Server vs Client Components (**Default = Server!**)

| Feature | Server Component (Default) | Client Component (`"use client"`) |
| :--- | :---: | :---: |
| **Client JS sent** | **0 KB** | Increases bundle |
| **`async` component?** | Yes (`async function Page()`) | No |
| **`useState`/`useEffect`/`onClick`** | No | Yes |
| **Secrets & DB access** | **Safe!** | **Dangerous!** |

- **Propagation:** Importing a child inside `"use client"` pulls it into the client bundle — keep `"use client"` at **small leaves** (`<LikeButton />`)!
- **Composition Pattern:** Pass a Server Component inside a Client Component via **`children`**!
- **Serialization:** Props crossing Server → Client must be JSON-serializable (no plain functions except Server Actions).

### 2. Fetching Patterns
- **Server Fetch:** `const res = await fetch(url);` directly inside `async` Server Component.
- **Parallel (FAST!) vs Waterfall (SLOW!):**
  ```js
  const [user, posts] = await Promise.all([getUser(id), getPosts(id)]); // Runs together!
  ```
- **Streaming:** Wrap slow part in **`<Suspense fallback={<p>Loading...</p>}>`** so fast header shows immediately!
- **Client Fetch:** `"use client"` + `useEffect` (or **SWR** / **TanStack Query** in prod for cache & dedupe).

### 3. Caching & Revalidation (Next.js 15/16 = **Uncached by Default!**)

| Goal | Classic `fetch` Syntax | Next.js 16 `cacheComponents: true` |
| :--- | :--- | :--- |
| **Always Fresh (SSR)** | `fetch(url)` / `{ cache: "no-store" }` | `await connection()` inside `<Suspense>` |
| **Static Cache (SSG)** | `fetch(url, { cache: "force-cache" })` | `"use cache"; cacheLife("hours");` |
| **Timed Refresh (ISR)** | `fetch(url, { next: { revalidate: 60 } })` | `"use cache"; cacheLife("minutes");` |
| **Tag for On-Demand** | `fetch(url, { next: { tags: ["books"] } })` | `"use cache"; cacheTag("books");` |

**4 Cache Layers:** Request Memoization (dedupes same GET in 1 render) • Data Cache • Full Route Cache • Client Router Cache.

**On-Demand Refresh (`next/cache`):**
- `revalidatePath("/courses")` → refreshes one URL.
- `revalidateTag("courses", "max")` → refreshes tagged data across app (2nd arg required in Next 16!).
- `updateTag("courses")` → immediate refresh inside a Server Action (*read-your-own-writes*).

---

## Common Traps (1 Glance)

| Mistake | Fix |
| :--- | :--- |
| Putting `"use client"` on whole `page.js` | Keep page Server; extract small interactive button |
| Using `export const dynamic` with `cacheComponents: true` | Use `await connection()` inside `<Suspense>` |
| Sequential `await` for independent calls | Use `Promise.all([...])` |
| Importing `prisma`/`fs` in Client Component | Keep DB/Node imports in Server Components only |

## Quick Viva Check

| Question | Short Answer |
| :--- | :--- |
| SSG vs SSR vs ISR? | Build-time vs per-request vs static + background refresh. |
| What is Hydration? | Attaching JS event listeners to server-rendered HTML in browser. |
| Server Component inside Client? | Pass it as `children` prop (Composition Pattern). |
| What is Streaming? | Sending fast shell first, filling slow `<Suspense>` chunks as ready. |
