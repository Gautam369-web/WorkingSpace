# Unit II: Rendering Strategies & Data Fetching

> **Course Outcome (CO2):** Apply rendering and data fetching strategies to develop responsive web applications.
> **Syllabus Coverage:**
> - **Chapter 3 — Rendering Strategies:** Server-Side Rendering (SSR), Static Site Generation (SSG), Incremental Static Regeneration (ISR), Client-side Rendering, Rendering Strategy Selection
> - **Chapter 4 — Data Fetching:** Server Components, Client Components, Fetch API, Client-side Fetching, Server-side Data Fetching, Caching and Revalidation
> - **Practicals Covered:** Practical 3 & Practical 4

---

# Chapter 3: Rendering Strategies

## 3.1 What is Rendering?

### Simple English
**Rendering** is the process of converting your React components (`JSX`) into **HTML** that a web browser can display on screen. The big design question in modern web apps is:
> **WHERE** should rendering happen (Server or Browser), and **WHEN** should it happen (Build time or Request time)?

### Hinglish Analogy: 4 Styles of Serving Food in a Restaurant!
Socho aap ek restaurant chala rahe ho — aap 4 tareeke se khana serve kar sakte ho:
1. **CSR (Client-Side Rendering):** Customer ko ghar par raw packet + recipe bhej di — **customer khud browser me pakayega** (assemble karega).
2. **SSG (Static Site Generation):** Subah hi 500 samosas bana kar tray me rakh liye — **har customer ko wahi ready-made samosa turant milta hai!**
3. **SSR (Server-Side Rendering):** Customer aane par **har baar kitchen me fresh garam pizza** banaya — thoda time lagta hai par 100% latest & customized milta hai!
4. **ISR (Incremental Static Regeneration):** Har 10 minute me purane samosas hata ke naya batch banate rehte ho — **fast speed bhi aur fresh data bhi!**

---

## 3.2 Client-Side Rendering (CSR)

### How It Works
1. User requests `/dashboard`.
2. Server sends a nearly empty HTML shell + JavaScript bundle (`bundle.js`).
3. Browser downloads JS, executes React, runs `useEffect()` to call an API, shows a loading spinner, and finally renders the UI.

```text
Browser requests page ──► Server sends empty HTML + JS
Browser runs JS ──► Browser fetches API ──► UI finally appears!
```

### When to Use CSR
- Highly interactive widgets: Live charts, drawing tools, calculators, rich text editors, real-time filtering without reload.
- Private user dashboards where SEO doesn't matter.

### Pros & Cons
- **Pros:** Zero load on server per UI interaction; super smooth SPA interactions.
- **Cons:** Slower First Contentful Paint (user sees spinner); larger JS download; weaker SEO if content loads late.

---

## 3.3 Static Site Generation (SSG)

### How It Works
1. During `npm run build`, Next.js executes the page **once** on the build server.
2. It generates pure `.html` + payload files and stores them on disk / **CDN** *(Content Delivery Network — duniya bhar me faili fast cache servers)*.
3. When 10,000 users visit the page, the CDN serves the exact same pre-built HTML in milliseconds!

```text
npm run build ──► HTML generated ONCE ──► Saved on CDN
User 1, User 2, ..., User 10,000 ──► Instant cached HTML!
```

### Example Code
```jsx
// app/about/page.js — Static by default (no dynamic APIs / uncached fetches)
export default function AboutPage() {
  return (
    <section>
      <h1>About INT257 Course</h1>
      <p>This page is built once during npm run build and served instantly!</p>
    </section>
  );
}
```

### Static Dynamic Routes (`generateStaticParams`)
What if you have 50 blog posts under `/blog/[slug]` and want all 50 pre-built at build time? Use `generateStaticParams()`!
```jsx
// app/blog/[slug]/page.js
export async function generateStaticParams() {
  return [{ slug: "intro" }, { slug: "routing" }, { slug: "caching" }];
}
```

### Pros & Cons
- **Pros:** Blazing fast (**TTFB** — *Time To First Byte, yaani server se pehla byte aane ka time* — near zero), ultra-cheap hosting (CDN), top-tier SEO.
- **Cons:** Data becomes stale if database updates — requires a rebuild (unless you use ISR!).

---

## 3.4 Server-Side Rendering (SSR / Dynamic Rendering)

### How It Works
Every single time a user visits the page, Next.js runs the React Server Component **fresh on the server**, fetches live data from the database/API, constructs HTML, and streams it to the browser.

```text
User A requests /profile ──► Server runs code + DB query ──► Fresh HTML for User A
User B requests /profile ──► Server runs code + DB query ──► Fresh HTML for User B
```

### When Next.js Switches a Route to Dynamic (SSR)
1. Using Dynamic Request APIs: `await cookies()`, `await headers()`, `await searchParams`.
2. Calling `await connection()` (Next.js 16 standard API for dynamic rendering).
3. Uncached `fetch(url)` (in Next.js 15/16, `fetch` is uncached by default!) or `fetch(url, { cache: "no-store" })`.
4. Route Segment Config (when `cacheComponents` is disabled): `export const dynamic = "force-dynamic";`.

### Code Example (Next.js 16 Safe Pattern)
```jsx
// app/live-status/page.js
import { Suspense } from "react";
import { connection } from "next/server";

async function LiveClock() {
  await connection(); // Signals Next.js: wait for real user request!
  const now = new Date().toLocaleTimeString();
  return <p>Fresh Server Time: {now}</p>;
}

export default function LiveStatusPage() {
  return (
    <div>
      <h1>Live Server Status</h1>
      <Suspense fallback={<p>Checking server clock...</p>}>
        <LiveClock />
      </Suspense>
    </div>
  );
}
```

### Pros & Cons
- **Pros:** Always 100% up-to-date data; safe access to user cookies/sessions; great SEO.
- **Cons:** Slightly higher server CPU load and latency compared to static CDN pages.

---

## 3.5 Incremental Static Regeneration (ISR)

### Simple English
ISR allows you to **create or update static pages after you've built your site**, without rebuilding the entire app! Pages are cached statically for speed, and regenerated in the background after a specified time window (`revalidate`) or on-demand.

### Hinglish Intuition
Socho ek News Website par 50,000 articles hain. Har request par DB hit karna mehenga padega (SSR), aur ek headline fix karne ke liye poori site dubara build karna (SSG) 20 minute lega!
ISR me hum kehte hain: **"Is page ko 60 seconds tak cache rakho. 60 seconds baad jab next user aaye, toh pehle usko turant purana cached page dikha do (zero wait!), aur background me chupchaap naya page generate karke cache update kar do!"** *(Stale-While-Revalidate pattern!)*

### Code Examples
**Classic Route Config (when `cacheComponents` is off):**
```jsx
export const revalidate = 60; // seconds

export default async function NewsPage() {
  const res = await fetch("https://api.example.com/news");
  const news = await res.json();
  return <div>{news.headline}</div>;
}
```

**Fetch-level Revalidation:**
```jsx
const res = await fetch("https://api.example.com/news", {
  next: { revalidate: 60 },
});
```

**Next.js 16 `'use cache'` + `cacheLife` (when `cacheComponents: true`):**
```jsx
import { cacheLife } from "next/cache";

export default async function NewsPage() {
  "use cache";
  cacheLife("minutes"); // Built-in profiles: "seconds", "minutes", "hours", "days"
  const res = await fetch("https://api.example.com/news");
  const news = await res.json();
  return <div>{news.headline}</div>;
}
```

---

## 3.6 Rendering Strategy Selection (Decision Matrix)

| Use Case | Recommended Strategy | Why? |
| :--- | :--- | :--- |
| Marketing Landing Page / Docs / Terms | **SSG** | Content rarely changes; needs maximum speed & SEO |
| E-commerce Product Page / Blog / News | **ISR** | Fast like SSG, updates periodically or on admin edit |
| User Account / Cart / Live Stock Prices | **SSR (Dynamic)** | Personalized per user or changes every second |
| Interactive Charts / Canvas / Live Calculator | **CSR** | Driven by instant user clicks & browser state |
| Mostly Static Page + 1 Live Widget (e.g. Navbar user avatar) | **Partial Prerendering (PPR / Cache Components)** | Static shell loads instantly; live `<Suspense>` streams in! |

---

# Chapter 4: Data Fetching

## 4.1 Server Components vs Client Components (RSC Architecture)

> **Golden Rule:** In Next.js App Router, **ALL components are Server Components by default** unless you put `"use client"` at the top of the file!

### Deep Comparison Table

| Feature | Server Component (Default) | Client Component (`"use client"`) |
| :--- | :--- | :--- |
| **Execution Environment** | Server ONLY | Pre-rendered on Server + Hydrated & Interactive on Browser |
| **Client JS Bundle Impact** | **0 KB** (code never ships to browser!) | Adds JS code & dependencies to browser bundle |
| **Can be `async`?** | Yes (`export default async function Page()`) | No (use `useEffect` or pass Promise + `use()`) |
| **React Hooks (`useState`, `useEffect`)** | Not Allowed | Allowed |
| **Event Handlers (`onClick`, `onChange`)** | Not Allowed | Allowed |
| **Browser APIs (`window`, `localStorage`)** | Not Allowed | Allowed |
| **Secrets & Direct DB Access** | **100% Safe** (`process.env.DB_URL`) | **DANGEROUS** (leaks to browser) |

### Two Crucial Rules About `"use client"` Boundary
1. **Network Boundary Propagation:** Agar aap kisi file me `"use client"` likhte ho aur usme 5 child components import karte ho, toh wo 5 child components bhi **Client bundle me chale jaate hain**! Isliye `"use client"` ko **jitna chhota aur leaf-level (e.g. sirf `<LikeButton />`)** ho sake wahan lagao, poore page par nahi!
2. **Composition Pattern (Passing Server Component inside Client Component):**
   You **CANNOT** `import` a Server Component directly inside a `"use client"` file.
   **Solution:** Pass the Server Component as **`children`** (or a prop)!
   ```jsx
   // app/page.js (Server Component)
   import ClientModal from "./ClientModal";
   import ServerDataList from "./ServerDataList";

   export default function Page() {
     return (
       <ClientModal>
         <ServerDataList /> {/* Server par hi run hoga! */}
       </ClientModal>
     );
   }
   ```
3. **Serialization Rule:** Props passed from a Server Component to a Client Component must be **JSON-serializable** *(yaani aisa data jo easily plain text/JSON me convert hoke network par bheja ja sake — jaise strings, numbers, booleans, arrays, plain objects)*. You **cannot** pass functions (except Server Actions) or class instances!

---

## 4.2 Server-Side Data Fetching & the Fetch API

### Basic Server Fetch
Next.js extends the standard Web `fetch()` API with caching and revalidation controls:

```jsx
// app/users/page.js (Server Component)
export default async function UsersPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) {
    throw new Error("Failed to load users"); // Caught by error.js!
  }
  const users = await res.json();

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name} ({u.email})</li>
      ))}
    </ul>
  );
}
```

### Sequential vs Parallel Data Fetching (Performance Secret!)
**Bad (Sequential Waterfall — Slow!):**
```js
// Agar har call 1 sec le, toh total = 2 seconds!
const user = await getUser(id);
const posts = await getUserPosts(id); // Waited unnecessarily for getUser!
```

**Good (Parallel Fetching with `Promise.all` — Fast!):**
```js
// Dono saath me start hongi -> total = 1 second!
const [user, posts] = await Promise.all([
  getUser(id),
  getUserPosts(id),
]);
```

### Streaming with `<Suspense>`
Agar page ka ek section fast hai (title) aur doosra slow hai (recommendations API taking 3 seconds), toh poora page 3 seconds block mat karo! Slow section ko `<Suspense>` me daal do:
```jsx
import { Suspense } from "react";

export default function ProductPage() {
  return (
    <div>
      <h1>Fast Product Header (Loads Instantly!)</h1>
      <Suspense fallback={<p>Loading reviews...</p>}>
        <SlowReviewsComponent />
      </Suspense>
    </div>
  );
}
```

---

## 4.3 Client-Side Data Fetching

Kab zaroori hota hai?
- Jab user search box me type kare aur har keystroke par results update hon.
- Infinite scroll / "Load More" button / live polling every 5 seconds.

### Method 1: `useEffect` + `fetch()` (Basic React Way)
```jsx
"use client";
import { useState, useEffect } from "react";

export default function LiveSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) return;
    setLoading(true);
    fetch(`/api/search?q=${encodeURIComponent(query)}`)
      .then((res) => res.json())
      .then((data) => {
        setResults(data);
        setLoading(false);
      });
  }, [query]);

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      {loading ? <p>Searching...</p> : <pre>{JSON.stringify(results)}</pre>}
    </div>
  );
}
```

### Method 2: Data Fetching Libraries (Industry Standard)
In real projects, `useEffect` lacks caching, **deduplication** *(ek hi data ke liye duplicate API calls rokna)*, and automatic retry. Developers use **SWR** (by Vercel) or **TanStack Query (React Query)**:
```jsx
const { data, error, isLoading } = useSWR("/api/students", fetcher);
```

---

## 4.4 Caching and Revalidation (Deep Dive!)

### Next.js 15 / 16 Default Behavior Change (MUST KNOW!)
- In older Next.js 13/14, `fetch()` was **cached by default** (which confused many beginners when data didn't update!).
- In **Next.js 15 and 16**, `fetch()` is **UNCACHED by default** (`no-store` semantics)! Caching is now **explicit opt-in**.

### Four Caching Layers in Next.js (Concept Overview)
1. **Request Memoization (React):** Same `GET fetch(url)` ek hi render pass me 3 components call karein, toh actual network request **sirf 1 baar** jaati hai!
2. **Data Cache:** `fetch` results ya `'use cache'` functions ko server par across requests store karta hai.
3. **Full Route Cache:** Static HTML + RSC payload build time par save hota hai.
4. **Router Cache (Client-side):** Browser memory me recently visited routes cached rehte hain taaki Back/Forward instant ho!

### How to Control Caching & Revalidation

| Goal | Code Syntax |
| :--- | :--- |
| **Always Fresh (No Cache / SSR)** | `await fetch(url)` *(default in Next 15/16)* or `{ cache: "no-store" }` |
| **Cache Forever Until Rebuilt (SSG)** | `await fetch(url, { cache: "force-cache" })` |
| **Time-Based Revalidation (ISR)** | `await fetch(url, { next: { revalidate: 60 } })` |
| **Tag Data for On-Demand Refresh** | `await fetch(url, { next: { tags: ["courses"] } })` |
| **Next.js 16 `'use cache'` Directive** | `"use cache"; cacheLife("hours"); cacheTag("courses");` |

### On-Demand Revalidation Functions (`next/cache`)
Jab admin naya course create kare, tab 60 seconds wait karne ke bajay **turant** cache invalidate karna:
1. **`revalidatePath("/courses")`:** Specific URL path ka cache clear karta hai.
2. **`revalidateTag("courses", "max")`:** Jitne bhi pages/fetches par `"courses"` tag laga hai, sabko stale-while-revalidate mark karta hai (Next.js 16 requires the second profile argument like `"max"`).
3. **`updateTag("courses")` (Next.js 16 Server Actions):** Turant fresh data ke saath UI refresh karta hai jab user khud mutation kare ("read-your-own-writes"!).

---

## Common Mistakes & Debugging Traps

1. **Making the whole `page.js` `"use client"`:** You lose Server Components, `async/await` fetching, SEO advantages, and leak bundle size!
2. **Importing `fs` or `prisma` inside a Client Component:** Crashes build because Node.js modules don't exist in the browser.
3. **Using `export const dynamic = "force-dynamic"` when `cacheComponents: true` is active in `next.config.mjs`:** Causes a build error! Use `await connection()` inside `<Suspense>` instead (or disable `cacheComponents` if practicing classic segment flags).
4. **Waterfall `await`s:** Awaiting independent fetches one after another instead of `Promise.all()`.

---

## Self-Test Exercises (With Answer Key)

1. **Q1:** You are building a stock-market live ticker page AND a Terms & Conditions page. Which rendering strategy fits each?
2. **Q2:** Why does a Client Component fail if you pass a callback function `onSave={() => ...}` from a Server Component?
3. **Q3:** You have a `fetch` call with `{ next: { tags: ["books"] } }`. When an admin adds a new book via a Server Action, which function should you call to update all pages displaying books?
4. **Q4:** What is Request Memoization?

<details>
<summary>Click to Reveal Answer Key</summary>

1. Stock-market ticker → **SSR** (plus client polling/websockets for live ticks). Terms & Conditions → **SSG** (rarely changes, ultra-fast).
2. Because Server Components send serialized JSON/RSC payload over the network to the Client Component, and ordinary JavaScript functions are **not serializable** (only Server Actions marked `'use server'` can cross the boundary).
3. **`revalidateTag("books", "max")`** (or **`updateTag("books")`** inside a Server Action for immediate read-your-own-writes!).
4. React automatically deduplicates identical `GET` `fetch()` calls within the same server render pass so duplicate API calls aren't fired across Navbar, Sidebar, and Page.

</details>

---

## Exam / Viva Quick Question Bank

1. **Q: Differentiate between SSR, SSG, and ISR.**
   - **Ans:** **SSG** builds HTML once at build time (`npm run build`); **SSR** builds fresh HTML on every incoming request; **ISR** builds statically at build/first time and regenerates pages in the background after a `revalidate` interval or on-demand trigger.
2. **Q: What is Hydration in React/Next.js?**
   - **Ans:** Hydration is the process on the client browser where React attaches event listeners (`onClick`, state) to the pre-rendered static HTML sent by the server, making the page interactive.
3. **Q: How can you use a Server Component inside a Client Component?**
   - **Ans:** By using the **Composition Pattern** — do not import the Server Component directly inside the Client Component; instead, render the Client Component in a parent Server Component and pass the Server Component as `children` or a prop.
4. **Q: What is Streaming in Next.js?**
   - **Ans:** Breaking a page into smaller chunks using `<Suspense>` (or `loading.js`) so fast parts of the page display immediately while slower server data streams in as soon as it's ready.
