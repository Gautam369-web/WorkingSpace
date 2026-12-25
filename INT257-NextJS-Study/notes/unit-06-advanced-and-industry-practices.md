# Unit VI: Advanced Next.js Features & Industry Practices

> **Course Outcome (CO6):** Analyze scalable Next.js application practices based on industry standards.
> **Syllabus Coverage:**
> - **Chapter 11 — Advanced Next.js Features:** Parallel Routes, Proxy, Intercepting Routes, Edge Runtime, Internationalization
> - **Chapter 12 — Industry Practices:** Project Architecture, Component Organization, Security Best Practices, Testing Overview

---

# Chapter 11: Advanced Next.js Features

## 11.1 Parallel Routes (`@slot` Folders)

### Simple English
**Parallel Routes** allow you to simultaneously render **two or more independent pages** inside the same layout! Each slot can stream independently with its own `loading.js` and `error.js`, and even maintain independent sub-navigation.

### Hinglish Intuition
Socho ek **Control Room Dashboard** hai jisme ek hi screen par 2 TV lage hain:
- Left TV (`@team`) team members dikhata hai.
- Right TV (`@analytics`) revenue charts dikhata hai.
Agar `@analytics` slow load ho raha hai ya usme error aa gaya, toh `@team` bina ruke aaram se chalta rahega!

### Folder Convention & Code
Slots use the **`@folder`** prefix. Remember: **`@slot` names do NOT appear in the URL!**

```text
app/dashboard/
├── layout.js             # Receives { children, team, analytics } props!
├── page.js               # Implicit @children slot
├── @team/
│   ├── page.js
│   ├── loading.js        # Independent loading UI just for @team!
│   └── default.js        # Fallback on hard reload when unmatched
└── @analytics/
    ├── page.js
    ├── error.js          # Independent error UI just for @analytics!
    └── default.js
```

```jsx
// app/dashboard/layout.js
export default function DashboardLayout({ children, team, analytics }) {
  return (
    <div>
      <div>{children}</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <section>{team}</section>
        <section>{analytics}</section>
      </div>
    </div>
  );
}
```
> **Why `default.js`?** Agar `@team` me `/dashboard/members` sub-route hai par `@analytics` me nahi hai, aur user browser refresh (hard navigation) kare, toh Next.js `@analytics` ke liye `default.js` render karta hai taaki 404 na aaye!

---

## 11.2 Proxy (`proxy.js` — Request Interception)

> **Next.js 16 Important Change:** Older Next.js (12–15) called this file `middleware.js`. In **Next.js 16**, `middleware` is deprecated and renamed to **`proxy.js` (`export function proxy(request)`)**!

### Simple English
**Proxy** lets you run lightweight server code **before a request reaches your route or page**. Based on the incoming request, you can redirect, rewrite URLs, check cookies, add custom headers, or return an early response.

### Hinglish Analogy: Society Security Gate
Building ke main gate par **Security Guard (`proxy.js`)** baitha hai:
- Koi bina entry pass ke `/admin` flat me jaane lage → gate se hi `/login` bhej do (**Redirect**).
- Koi `/old-blog` maange → chupchaap `/new-blog` ka content de do bina URL badle (**Rewrite**).
- Har response par security stamp (Header) lagana → gate par hi laga do!

### Complete `proxy.js` Example (Placed at project root, beside `app/`)

```js
// proxy.js
import { NextResponse } from "next/server";

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const session = request.cookies.get("session")?.value;

  // 1. Auth Redirect Example
  if (pathname.startsWith("/admin") && !session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 2. Add Custom Response Header
  const response = NextResponse.next();
  response.headers.set("X-App-Course", "INT257");
  return response;
}

// Matcher: Batata hai proxy KIN URLs par chalni chahiye (static assets exclude karein!)
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
```

> **Good to Know:** Proxy ko hamesha fast aur lightweight rakho — yahan heavy database queries mat chalao!

---

## 11.3 Intercepting Routes (`(.)`, `(..)`, `(...)`)

### Simple English
**Intercepting Routes** let you load a route from another part of your app **inside the current layout (like a modal popup)** during client-side soft navigation, while still rendering the **full dedicated page** if the user refreshes the browser or opens the URL directly!

### Hinglish Intuition: Instagram Photo Modal Magic!
1. Aap `/feed` scroll kar rahe ho aur kisi photo par click karte ho → URL badal ke `/photo/123` ho jata hai, par background me `/feed` dikhta rehta hai aur photo ek **Modal Popup** me khulti hai!
2. Ab agar aap usi `/photo/123` link ko WhatsApp par dost ko bhejo ya page refresh karo → poora **dedicated photo page** khulta hai (modal nahi)!

### Folder Prefixes (Matches Route Segments, NOT `@slots`)
- `(.)folder` → Same segment level
- `(..)folder` → One level up
- `(..)(..)folder` → Two levels up
- `(...)folder` → From root `app/` directory

```text
app/
├── layout.js                # Renders {children} and {modal} (Parallel Route!)
├── feed/
│   └── page.js              # Links to /photo/123
├── photo/
│   └── [id]/
│       └── page.js          # Full page on refresh / direct link!
└── @modal/
    ├── default.js           # Returns null when modal is closed
    └── (..)photo/
        └── [id]/
            └── page.js      # Modal overlay when clicked from /feed!
```

---

## 11.4 Edge Runtime vs Node.js Runtime

### Conceptual Understanding (For Syllabus & Architecture)
Historically, Next.js supported two server execution runtimes:
1. **Node.js Runtime (Default):** Full Node.js APIs (`fs`, `crypto`, TCP database connections like Prisma/Postgres). Runs in central server regions.
2. **Edge Runtime:** Lightweight V8 isolate environment *(ek chhota mini-sandbox jisme JavaScript turant start hota hai, poora Node.js server boot kiye bina)* using Web Standard APIs (`fetch`, `Request`, `Response`, `WebCrypto`) running on CDN edge locations globally near the user for near-zero cold starts — **but cannot use `fs` or standard Node TCP drivers!**

| Comparison | Node.js Runtime | Edge Runtime |
| :--- | :--- | :--- |
| **APIs** | Full Node.js (`fs`, `path`, native packages) | Web Standard APIs only |
| **Cold Start** | Moderate | Ultra-fast (milliseconds) |
| **DB Access** | Full SQL/ORM (Prisma, Mongoose, `pg`) | HTTP-based DBs only (Neon HTTP, Upstash Redis) |

> **Next.js 16 Update Note:** In Next.js 16, route-level `export const runtime = 'edge'` is **deprecated**! The **Node.js runtime** is now the default and recommended runtime for pages and route handlers, while `proxy.js` / CDN handles lightweight edge routing and redirects.

---

## 11.5 Internationalization (i18n — Multi-Language Apps)

**Internationalization (i18n)** makes your app support multiple languages/regions (e.g., `/en/about`, `/hi/about`).

### 3-Step Implementation in App Router
1. **Locale Detection in `proxy.js`:** Check browser's `Accept-Language` header (e.g., `hi-IN` or `en-US`) and redirect `/about` → `/en/about` or `/hi/about`.
2. **Dynamic `[lang]` Segment:** Move pages under `app/[lang]/...` (e.g., `app/[lang]/page.js`).
3. **Server-Side Dictionaries (Zero Client JS Bloat!):**
   ```text
   dictionaries/
   ├── en.json    -> { "welcome": "Welcome to INT257" }
   └── hi.json    -> { "welcome": "INT257 me aapka swagat hai" }
   ```
   ```jsx
   // app/[lang]/page.js
   const dictionaries = {
     en: () => import("@/dictionaries/en.json").then((m) => m.default),
     hi: () => import("@/dictionaries/hi.json").then((m) => m.default),
   };

   export default async function LocalizedHome({ params }) {
     const { lang } = await params;
     const dict = await (dictionaries[lang] || dictionaries.en)();
     return <h1>{dict.welcome}</h1>;
   }
   ```

---

# Chapter 12: Industry Practices

## 12.1 Scalable Project Architecture

Bade production projects me files ko messy hone se bachane ke liye proven patterns use karte hain:

### Recommended Production Folder Structure
```text
src/ (or root)
├── app/
│   ├── (marketing)/          # Route Group -> URL: "/", "/pricing"
│   │   ├── layout.js
│   │   └── page.js
│   ├── (dashboard)/          # Route Group -> URL: "/overview", "/billing"
│   │   ├── layout.js
│   │   └── overview/
│   │       ├── _components/  # Private folder (colocated, never a route!)
│   │       └── page.js
│   └── api/                  # REST Route Handlers
├── components/
│   └── ui/                   # Reusable Design System (Button, Modal, Input)
├── lib/
│   ├── dal/                  # Data Access Layer (Auth check + DB queries in one place!)
│   ├── db.js                 # Database / Prisma singleton
│   ├── auth.js               # Session helpers
│   └── validators.js         # Shared Zod schemas
└── proxy.js                  # Request guard / redirects
```

### What is a Data Access Layer (DAL)?
Instead of scattering raw `prisma.user.findUnique()` calls inside 20 different pages, create central DAL functions (`lib/dal/courses.js`) that:
1. Verify session & role first.
2. Fetch from DB.
3. Return **only safe DTO fields** *(DTO = Data Transfer Object — matlab sirf zaroori safe fields `{ id, name }` bhejna, secret password hashes hata kar!)*.

---

## 12.2 Component Organization Best Practices

1. **Keep Client Components at the Leaves:** Page aur Layout ko Server Component rakho; sirf interactive button/search input ko `"use client"` banao.
2. **Use Composition Over Direct Imports:** Server Components ko Client wrapper ke `children` prop me pass karo.
3. **Colocate Route-Specific Files:** Jo component sirf `/dashboard` me use hota hai, use `app/dashboard/_components/` me rakho; global buttons ko `components/ui/` me.
4. **Avoid Giant Barrel Files (`index.js` re-exporting 100 files):** Ek `index.js` se sab kuch re-export karne se bundler ka **tree-shaking** *(unused code hata kar bundle chhota karna)* slow ho sakta hai; direct imports (`@/components/ui/Button`) fast aur clean rehte hain.

---

## 12.3 Security Best Practices Checklist

1. **`import "server-only"`:** Sensitive backend files (`lib/db.js`, `lib/dal/*`) ke top par `import "server-only";` lagao — agar koi galti se use Client Component me import karega, toh build turant error dekar data leak rok dega!
2. **Verify Auth & Ownership in EVERY Server Action & Route Handler:** Never assume a hidden UI button means the backend is safe.
3. **Validate All Inputs with Zod:** Server par types, lengths, aur formats check karo.
4. **Protect Environment Secrets:** Never put `NEXT_PUBLIC_` on secrets; keep `.env.local` in `.gitignore`.
5. **Prevent XSS:** Avoid `dangerouslySetInnerHTML` unless sanitized with `DOMPurify`.
6. **Set Security Headers in `next.config.mjs`:**
   - `X-Frame-Options: DENY` (**Clickjacking** protection — *kisi fake site ko aapki site invisible frame me daal kar galat click karwane se rokna*)
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - **Content-Security-Policy (CSP):** Browser ko batana ki sirf trusted scripts/images hi load hongi, hacker ki script block karo.

---

## 12.4 Testing Overview

Ek industry-grade Next.js application ko **Testing Pyramid** ke 3 levels par test kiya jata hai:

| Testing Level | Tools | What It Tests | Note for Next.js App Router |
| :--- | :--- | :--- | :--- |
| **1. Unit Tests** | **Vitest** / Jest | Pure utilities, Zod validators, pricing calculations | Fast, runs in milliseconds |
| **2. Component Tests** | **Vitest + React Testing Library** | Interactive Client Components (clicks, form errors, states) | Great for synchronous components |
| **3. End-to-End (E2E) Tests** | **Playwright** / Cypress | Real **headless browser** *(bina screen window khole background me chalne wala browser)* testing full flows (Login → Server Component → Server Action → DB) | **Essential** because async Server Components can't run cleanly in pure unit tests! |

### Minimal E2E Playwright Test Example
```js
import { test, expect } from "@playwright/test";

test("navigates to Unit 1 Lab and opens dynamic route", async ({ page }) => {
  await page.goto("http://localhost:3000/");
  await page.getByRole("link", { name: /Start Unit 1 Live Lab/i }).click();
  await expect(page).toHaveURL(/\/labs\/unit-1/);
});
```

---

## Common Mistakes & Debugging Traps

1. **Missing `default.js` in Parallel Routes:** Refreshing a nested route causes a `404` for unmatched `@slots`.
2. **Missing `matcher` in `proxy.js`:** Proxy intercepts `/_next/static/*` CSS/JS files and breaks styling or causes infinite redirect loops!
3. **Mixing `@slot` names in Intercepting Route `..` counts:** Remember `@modal` is a slot, NOT a URL segment!
4. **Importing DB client into Client Components:** Guard server files with `import "server-only"`.

---

## Self-Test Exercises (With Answer Key)

1. **Q1:** You create `app/dashboard/@revenue/page.js`. Does the URL `/dashboard/revenue` work?
2. **Q2:** In Next.js 16, what replaced `middleware.js` and what is its exported function named?
3. **Q3:** You want clicking a product card on `/shop` to open a modal at `/products/42`, while refreshing `/products/42` shows the full product page. Which two Next.js features work together here?
4. **Q4:** Why is Playwright (E2E) recommended alongside Vitest in App Router?

<details>
<summary>Click to Reveal Answer Key</summary>

1. **No!** `@revenue` is a Parallel Route slot, not a URL segment. It renders inside `app/dashboard/layout.js` at `/dashboard`.
2. **`proxy.js`** (`export function proxy(request)`).
3. **Parallel Routes (`@modal`)** + **Intercepting Routes (`(..)products/[id]`)**!
4. Vitest cannot natively execute async Server Components interacting with Next.js server boundaries (`cookies()`, streaming, Server Actions), whereas Playwright tests the real rendered application end-to-end in a browser.

</details>

---

## Exam / Viva Quick Question Bank

1. **Q: What are Parallel Routes and what problem do they solve?**
   - **Ans:** Parallel Routes (`@slot`) render multiple independent pages simultaneously within the same layout, allowing independent loading skeletons, error boundaries, and sub-routes for separate dashboard panels or modals.
2. **Q: Differentiate between Redirect and Rewrite in `proxy.js`.**
   - **Ans:** `NextResponse.redirect()` sends a `307/308` response changing the browser's URL bar to the new location. `NextResponse.rewrite()` serves content from a different internal route while keeping the original URL visible in the browser bar.
3. **Q: What is the Data Access Layer (DAL) pattern and why is it secure?**
   - **Ans:** A centralized server-only module (`lib/dal/`) that handles authentication, authorization checks, database queries, and DTO filtering in one place, preventing pages or actions from forgetting security checks or leaking sensitive fields.
4. **Q: What is the role of `import "server-only"`?**
   - **Ans:** It acts as a build-time guardrail: if a developer accidentally imports a server-only file (containing DB clients or secret keys) into a `"use client"` component, the build fails immediately rather than exposing secrets to the browser.
