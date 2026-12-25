# Unit II: Rendering Strategies & Data Fetching

> **Course Outcome (CO2)**: Apply rendering and data fetching strategies to develop responsive web applications.
> **Linked Practicals**: Practical 3 & Practical 4

---

## Part 1: Rendering Strategies (Page Kaise Aur Kab Banta Hai?)

"Rendering" ka matlab hai React code (`JSX`) ko actual **HTML** me convert karna jo browser screen par dikha sake. Next.js aapko **4 main rendering strategies** deta hai:

### 1. Client-Side Rendering (CSR)
**Simple English:**
The server sends an almost empty HTML file + a JavaScript bundle. The user's **browser** runs JavaScript, fetches data, and builds the UI.

**Hinglish:**
Socho aapne IKEA se flat-pack table mangwayi — ghar par boxes aur screws aaye, aur **aapko khud browser me assemble karna pada**.
- **Pros:** Highly interactive (dashboards, calculators, live filters).
- **Cons:** Initial load slow ho sakta hai; search engines (Google) ke liye empty HTML achha nahi hota.
- **Next.js me kab hota hai?** Jab component ke top par `"use client"` lagate hain aur `useEffect` / `useState` se data fetch karte hain.

---

### 2. Static Site Generation (SSG)
**Simple English:**
HTML is generated **once at build time** (`npm run build`). Every user gets the exact same pre-built HTML from a CDN almost instantly!

**Hinglish:**
Socho restaurant ne subah hi 500 samosas bana kar rakh liye — customer aate hi turant serve! Wait time = zero!
- **Best for:** Blogs, documentation, About page, Marketing landing pages (jahan data baar-baar change nahi hota).
- **Speed:** Fastest possible!

```jsx
// Static page example (default in Next.js when no dynamic APIs/uncached fetch are used)
export default function AboutPage() {
  return <h1>About Our Course — Pre-built at Build Time!</h1>;
}
```

---

### 3. Server-Side Rendering (SSR / Dynamic Rendering)
**Simple English:**
HTML is generated **fresh on the server for every single request**. When a user opens the URL, the server fetches the latest data, builds HTML, and sends it to the browser.

**Hinglish:**
Socho aapne pizza order kiya — har customer ke liye **fresh oven se garma-garam** ban kar aata hai! Thoda time lagta hai, par har baar **100% latest** milta hai.
- **Best for:** Live stock prices, user profile dashboard, cart page, search results.
- **Next.js me kab trigger hota hai?**
  - Jab aap `export const dynamic = "force-dynamic";` use karte ho, ya
  - `fetch(url, { cache: "no-store" })` (Next.js 15/16 me default `fetch` dynamic hota hai!), ya
  - `cookies()`, `headers()`, ya `searchParams` read karte ho.

```jsx
// app/live-time/page.js
export const dynamic = "force-dynamic";

export default function LiveTimePage() {
  const serverTime = new Date().toLocaleTimeString();
  return <h1>Fresh Server Time on Every Refresh: {serverTime}</h1>;
}
```

---

### 4. Incremental Static Regeneration (ISR)
**Simple English:**
ISR gives you the **speed of SSG** + the **freshness of SSR**. The page is cached statically, and after a set time (e.g., 60 seconds), Next.js silently regenerates the page in the background!

**Hinglish:**
Socho newspaper har 1 ghante me update hota hai — har second naya print nahi hota, par puraana bhi nahi rehta! **Best of both worlds!**
- **Best for:** News websites, e-commerce product pages, weather info, course catalog.

```jsx
// Revalidates page every 30 seconds
export const revalidate = 30;

export default async function NewsPage() {
  const res = await fetch("https://api.example.com/news", {
    next: { revalidate: 30 },
  });
  const news = await res.json();
  return <pre>{JSON.stringify(news, null, 2)}</pre>;
}
```

---

### 5. Rendering Strategy Selection (Kaunsi Strategy Kab Choose Karein?)

| Strategy | Kab Render Hota Hai? | Data Freshness | Best Use Case |
| :--- | :--- | :--- | :--- |
| **SSG** | Build time (`npm run build`) | Static (until rebuild) | Docs, Landing pages, Terms & Conditions |
| **ISR** | Build time + background refresh every `N` sec | Semi-fresh | Blog posts, Product catalog, News feed |
| **SSR** | Every user request | Always 100% real-time | User dashboard, Checkout, Live scores |
| **CSR** | Inside user's browser | Real-time interactive | Charts, Live search input, Drawing canvas |

---

## Part 2: Data Fetching

### 1. Server Components vs Client Components

**Golden Rule of App Router:**
> **By default, EVERY component in `app/` is a Server Component!**

| Feature | Server Component (Default) | Client Component (`"use client"`) |
| :--- | :--- | :--- |
| **Where it runs** | Only on the Server | Server (initial HTML) + Browser |
| **`async/await` component** | Allowed (`async function Page()`) | Not allowed directly on component |
| **Hooks (`useState`, `useEffect`)** | Not allowed | Allowed! |
| **Event handlers (`onClick`, `onChange`)** | Not allowed | Allowed! |
| **DB queries & API Secrets** | Safe! Never sent to browser | Dangerous! Code goes to browser |
| **Bundle size impact** | Zero JS sent to browser | Increases client JS bundle |

**Hinglish Rule of Thumb:**
- Jab tak aapko `onClick`, `onChange`, `useState`, `useEffect`, ya browser API (`localStorage`, `window`) nahi chahiye — **Server Component hi rakho!**
- Sirf us chhote interactive button/form ke liye `"use client"` file banao jahan click/typing zaroori hai.

---

### 2. Fetch API & Server-Side Data Fetching

Server Component me seedha `async/await` aur `fetch()` use kar sakte ho — `useEffect` ya `loading` state manually likhne ki zaroorat nahi!

```jsx
// app/posts/page.js (Server Component)
export default async function PostsPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }
  const posts = await res.json();

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

---

### 3. Client-Side Data Fetching

Jab user ke click/filter karne par browser se data laana ho (e.g., search bar typing, "Load More" button):

```jsx
"use client";
import { useState, useEffect } from "react";

export default function ClientPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading on client...</p>;
  return (
    <ul>
      {posts.map((p) => (
        <li key={p.id}>{p.title}</li>
      ))}
    </ul>
  );
}
```
*(Industry tip: Production client fetching me `SWR` ya `TanStack Query` use karna best rehta hai caching & retries ke liye.)*

---

### 4. Caching and Revalidation (Data Store & Refresh Kaise Karein?)

**Important Next.js 15 / 16 Update:**
Next.js 15+ me `fetch()` **by default uncached (`no-store`)** hota hai! Aap khud decide karte ho kya cache karna hai:

1. **Uncached (Always Fresh / SSR):**
   ```js
   await fetch(url); // or explicit: fetch(url, { cache: "no-store" })
   ```
2. **Cached (Static / SSG):**
   ```js
   await fetch(url, { cache: "force-cache" });
   ```
3. **Time-based Revalidation (ISR):**
   ```js
   await fetch(url, { next: { revalidate: 60 } }); // refresh after 60s
   ```
4. **Tag-based / On-Demand Revalidation (Manual Refresh):**
   Jab admin naya product add kare, tab turant purana cache clear karo!
   ```js
   // Fetch with a tag:
   await fetch(url, { next: { tags: ["products"] } });

   // Later inside a Server Action / Route Handler:
   import { revalidatePath, revalidateTag } from "next/cache";
   revalidatePath("/products");        // specific route refresh
   revalidateTag("products", "max");   // sab jagah jahan "products" tag hai
   ```

> **Next.js 16 Important Update (`cacheComponents: true`):**
> Next.js 16.5+ ke naye projects me `next.config.mjs` me `cacheComponents: true` by default enabled hota hai. Is mode me:
> - Purane `export const dynamic = "force-dynamic"` aur `export const revalidate = 30` ki jagah:
>   - Dynamic rendering ke liye `import { connection } from "next/server"; await connection();` + `<Suspense>` use karte hain.
>   - Caching (SSG/ISR) ke liye function ya component ke top par `"use cache";` aur `cacheLife("hours")` use karte hain!
> - Agar aapko classic textbook syntax (`export const dynamic` / `revalidate`) test karni ho, toh `next.config.mjs` se `cacheComponents: true` hata kar bhi practice kar sakte ho.

---

## Hands-On Practice Tasks (Unit II)

1. Ek page banao jo server time print kare with `dynamic = "force-dynamic"` aur refresh karke dekho time badalta hai ya nahi.
2. Doosra page banao with `revalidate = 10` — 10 second ke andar refresh karo (same time dikhega) aur 10 second baad refresh karo (naya time aayega!).
3. Ek Server Component aur ek Client Component banao, aur dekho `console.log()` server terminal me kab aata hai aur browser console me kab!
