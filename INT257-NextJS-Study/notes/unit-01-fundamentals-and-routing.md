# Unit I: Fundamentals of Next.js & Routing and Navigation

> **Course Outcome (CO1)**: Explain the architecture and routing mechanisms of Next.js applications.
> **Linked Practicals**: Practical 1 & Practical 2

---

## Part 1: Fundamentals of Next.js

### 1. Introduction to Next.js (Next.js Kya Hai?)

**Simple English:**
Next.js is a **full-stack React framework** built by Vercel. While React is only a **UI library** (it helps you build components like buttons, cards, and pages), Next.js adds everything needed to build a complete, fast, production-ready web application — including routing, server-side rendering, backend APIs, image optimization, and easy deployment.

**Hinglish Explanation:**
Socho **React** sirf ek **car ka engine** hai — bahut powerful hai, par usse chalane ke liye aapko khud steering wheel (Routing), gearbox (Build tool), headlights (SEO), aur body (Backend/SSR) alag-alag lagane padte hain.
**Next.js** ek **complete ready-to-drive car** hai jo React ke engine par bani hai! Isme routing, backend API, fast loading, SEO, sab kuch built-in milta hai.

#### React vs Next.js (Quick Comparison)

| Feature | Plain React (e.g., Vite) | Next.js (App Router) |
| :--- | :--- | :--- |
| **Type** | UI Library | Full-stack Framework |
| **Rendering** | Mostly Client-Side (CSR) | Server-Side (SSR), Static (SSG), ISR + Client |
| **Routing** | External library chahiye (`react-router-dom`) | Built-in **File-based Routing** |
| **Backend / API** | Alag Express/Node server banana padta hai | Built-in **Route Handlers** & **Server Actions** |
| **SEO** | Weak by default (empty HTML initially) | Strong (HTML server se ready aata hai) |

---

### 2. Features of Next.js (Next.js ki Khaas Baatein)

1. **App Router & File-based Routing**: Folder banao, route ready! Extra router config nahi likhni padti.
2. **React Server Components (RSC)**: Components by default server par run hote hain -> browser ko kam JavaScript bhejni padti hai -> website super fast hoti hai.
3. **Multiple Rendering Modes**: SSR, SSG, ISR, aur CSR sab ek hi app me mix kar sakte ho.
4. **Full-Stack Capabilities**: Route Handlers (REST APIs) aur Server Actions (form submit directly server function se) built-in hain.
5. **Built-in Optimizations**: `next/image` (auto image resize/WebP), `next/font` (zero layout shift fonts), automatic Code Splitting.
6. **Built-in Loading & Error Handling**: Sirf `loading.js` aur `error.js` file banao, Next.js khud handle kar lega.
7. **TypeScript, Tailwind CSS & ESLint Support**: Setup ke time hi ready milta hai.

---

### 3. Project Structure (Folder aur Files Samjho)

Jab aap `npx create-next-app@latest` chalate ho, toh aisa structure milta hai:

```text
my-nextjs-app/
├── app/                   # MAIN FOLDER (App Router yahin rehta hai!)
│   ├── layout.js          # Root layout (<html> aur <body> sab pages ke liye common)
│   ├── page.js            # Home page -> URL: "/"
│   ├── globals.css        # Global CSS / Tailwind import
│   └── favicon.ico        # Browser tab icon
├── public/                # Static files (images, icons, PDFs) -> URL: "/logo.png"
├── node_modules/          # Installed npm packages (Git me push nahi karte)
├── next.config.mjs        # Next.js settings (image domains, redirects, etc.)
├── package.json           # Project metadata, dependencies & scripts (dev, build, start)
├── eslint.config.mjs      # Code quality rules
└── .gitignore             # Git ko batata hai kaunsi files ignore karni hain (.next, node_modules)
```

**Hinglish Tip:**
- `app/` ke andar jo bhi folders banoge, wo URL paths ban jaate hain.
- `public/` ke andar jo images rakhoge (e.g., `public/hero.png`), unhe code me seedha `/hero.png` likh ke access karte hain (`public` nahi likhte URL me!).
- `.next/` folder automatic banta hai jab app run/build hota hai — isko kabhi manually edit nahi karte.

---

### 4. App Router (`app/` directory)

**Simple English:**
The **App Router** (introduced in Next.js 13+ and standard in Next.js 15/16) uses the `app/` directory. It is built on **React Server Components**, supports **shared nested layouts**, streaming `loading.js` states, `error.js` boundaries, and Server Actions.
*(Older Next.js versions used the `pages/` directory, called Pages Router — aajkal modern projects App Router hi use karte hain.)*

**Special Reserved Filenames in `app/` (Ye naam fix hain!):**

| File Name | Kaam (Purpose) |
| :--- | :--- |
| `page.js` (or `.jsx`/`.tsx`) | Route ka actual UI — **bina `page.js` ke URL open nahi hoga!** |
| `layout.js` | Shared wrapper UI (Navbar, Sidebar, Footer) jo child pages par persist rehta hai |
| `loading.js` | Jab page/data load ho raha ho tab automatic spinner/skeleton dikhata hai |
| `error.js` | Agar page me crash/error aaye toh poora app crash hone ke bajay fallback UI dikhata hai (must be `'use client'`) |
| `not-found.js` | Custom 404 page jab koi galat URL khole ya `notFound()` call ho |
| `route.js` | Backend REST API endpoint banata hai (same folder me `page.js` aur `route.js` ek saath nahi rakh sakte) |

---

### 5. Development Workflow (Kaam Kaise Karte Hain?)

1. **Create App**: `npx create-next-app@latest my-app`
2. **Start Dev Server**: `npm run dev`
   - Runs at `http://localhost:3000`
   - **Fast Refresh / Hot Reload**: Code save karte hi browser bina refresh hue update ho jata hai.
3. **Edit & Build Routes**: `app/` me folders aur `page.js` files banate hain.
4. **Lint Check**: `npm run lint` — syntax aur best-practice warnings check karne ke liye.
5. **Production Build & Test**:
   - `npm run build` — app ko optimize karke `.next/` me compile karta hai.
   - `npm run start` — compiled production server chalata hai.

---

## Part 2: Routing and Navigation

### 1. File-based Routing (Folder = URL!)

**Simple English:**
In Next.js, you don't write `<Route path="/about" element={<About />} />`. Instead, **folders define URL segments**, and a `page.js` file inside that folder makes the route publicly accessible.

**Example:**
```text
app/
├── page.js              ──►  http://localhost:3000/
├── about/
│   └── page.js          ──►  http://localhost:3000/about
└── contact/
    └── page.js          ──►  http://localhost:3000/contact
```

**Important Rule (Hinglish):**
Agar aapne `app/components/Card.js` banaya aur usme `page.js` nahi hai, toh `/components` URL **accessible nahi hoga**. Ye bahut useful hai kyunki aap safely helper files route folders ke paas rakh sakte ho!

---

### 2. Nested Routes (Folder ke Andar Folder)

**Simple English:**
Putting folders inside folders creates **multi-segment (nested) URLs**.

```text
app/
└── dashboard/
    ├── page.js              ──►  /dashboard
    ├── settings/
    │   └── page.js          ──►  /dashboard/settings
    └── profile/
        └── page.js          ──►  /dashboard/profile
```

---

### 3. Dynamic Routes (`[slug]` or `[id]`)

**Simple English:**
What if you have 1,000 products or blog posts? You cannot create 1,000 folders! Instead, wrap the folder name in **square brackets** like `[id]` or `[slug]`. It matches any value in that URL segment.

**Hinglish:**
Socho Amazon par 10 lakh products hain — har product ke liye alag folder banana impossible hai! Isliye `[id]` naam ka folder banate hain. `/products/1`, `/products/shoes`, `/products/999` — sab ek hi `app/products/[id]/page.js` file handle karti hai.

```text
app/
└── courses/
    ├── page.js              ──►  /courses
    └── [id]/
        └── page.js          ──►  /courses/1, /courses/nextjs, /courses/42
```

**Code Example (Next.js 15/16 Important Rule: `params` is a Promise!):**
```jsx
// app/courses/[id]/page.js
export default async function CourseDetailPage({ params }) {
  // Next.js 15/16 me params ko 'await' karna zaroori hai!
  const { id } = await params;

  return (
    <div>
      <h1>Course ID: {id}</h1>
    </div>
  );
}
```

#### Bonus: Catch-All Dynamic Routes (`[...slug]`)
- `app/docs/[...slug]/page.js` matches `/docs/a`, `/docs/a/b`, `/docs/a/b/c`.
- `app/docs/[[...slug]]/page.js` (double brackets) also matches `/docs` itself!

---

### 4. Layouts (`layout.js`)

**Simple English:**
A Layout is UI that is **shared between multiple pages**. On navigation, layouts **preserve state**, remain interactive, and **do not re-render**.
- `app/layout.js` is the **Root Layout** (mandatory — must have `<html>` and `<body>`).
- `app/dashboard/layout.js` is a **Nested Layout** — sirf `/dashboard` aur uske child pages (`/dashboard/settings`) ko wrap karega!

**Visual Diagram:**
```text
RootLayout (<html> + Top Navbar + Footer)
  └── DashboardLayout (Left Sidebar)
        └── page.js (/dashboard/settings)
```

**Code Example:**
```jsx
// app/dashboard/layout.js
import Link from "next/link";

export default function DashboardLayout({ children }) {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <aside>
        <h3>Sidebar</h3>
        <Link href="/dashboard">Overview</Link>
        <Link href="/dashboard/settings">Settings</Link>
      </aside>
      <main>{children}</main>
    </div>
  );
}
```
Yahan `{children}` ki jagah active route ka `page.js` automatically render hota hai!

---

### 5. Navigation (`<Link>` and `useRouter`)

Next.js me ek page se doosre page par jaane ke **2 main tareeke** hain:

#### A. `<Link>` Component (90% cases me yahi use karo!)
Normal HTML `<a>` tag poora page reload karta hai (slow!). Next.js ka `<Link>` **client-side navigation** karta hai bina page refresh kiye, aur background me next page ko **prefetch** bhi kar leta hai!

```jsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/courses">Courses</Link>
      <Link href="/courses/101">Course 101</Link>
    </nav>
  );
}
```

#### B. `useRouter()` Hook (Programmatic Navigation)
Jab button click, login success, ya form submit ke baad code ke through redirect karna ho — tab `useRouter` from `next/navigation` use karte hain (only in `'use client'` components!).

```jsx
"use client";
import { useRouter } from "next/navigation";

export default function GoBackButton() {
  const router = useRouter();

  return (
    <button onClick={() => router.push("/courses")}>
      Go to Courses
    </button>
  );
}
```
*Common methods:* `router.push('/path')`, `router.replace('/path')`, `router.back()`, `router.refresh()`.
*(Warning: Always import from `next/navigation` in App Router, NOT `next/router`!)*

---

### 6. Error UI (`error.js`) and Loading UI (`loading.js`)

#### A. `loading.js` (Automatic Loading Spinner/Skeleton)
Jab kisi route ka Server Component data load karne me time leta hai (e.g., 2 seconds), toh `loading.js` automatically dikhta hai jab tak `page.js` ready nahi hota. Under the hood, Next.js ise React `<Suspense>` me wrap karta hai.

```jsx
// app/courses/loading.js
export default function Loading() {
  return <p>Loading courses... Please wait!</p>;
}
```

#### B. `error.js` (Graceful Error Boundary)
Agar route me runtime error aaye, toh white crash screen dikhane ki jagah `error.js` ek clean fallback UI aur **"Try Again"** (`retry()`) button dikhata hai.
**Rule:** `error.js` **MUST** have `"use client";` at the very top!

```jsx
// app/courses/error.js
"use client";

export default function Error({ error, retry }) {
  return (
    <div>
      <h2>Kuch galat ho gaya! ({error.message})</h2>
      <button onClick={() => retry()}>Try Again</button>
    </div>
  );
}
```
*(Note: Next.js 16 me `retry()` server data ko re-fetch + re-render karne ke liye preferred hai; older versions ya client-only state clear ke liye `reset()` use hota tha.)*

#### C. `not-found.js` (404 Page)
Jab user kisi invalid route par jaaye ya code me `notFound()` function call ho:
```jsx
import { notFound } from "next/navigation";

// inside page.js:
if (!course) {
  notFound(); // shows nearest not-found.js
}
```

---

## Hands-On Practice Tasks (Unit I)

Ye sab abhi `practice-app/` me bana hua hai — chalao aur modify karke dekho:

1. **Task 1 (Explore Structure)**: `practice-app/app/layout.js` aur `practice-app/app/page.js` kholkar dekho kaise Root Layout sab pages ko wrap karta hai.
2. **Task 2 (Create Your Own Route)**: `practice-app/app/profile/page.js` banao aur Navbar me uska `<Link href="/profile">` add karo.
3. **Task 3 (Nested Layout)**: `practice-app/app/labs/unit-1/dashboard/` me jaakar dekho kaise nested layout kaam karta hai aur ek naya sub-page `/labs/unit-1/dashboard/analytics` add karo.
4. **Task 4 (Dynamic Route)**: `/labs/unit-1/topics/[slug]` kholo aur URL me apna custom naam daal kar dekho (e.g., `/labs/unit-1/topics/my-custom-topic`).
5. **Task 5 (Test Loading & Error UI)**:
   - `/labs/unit-1/slow-demo` kholo aur 1.5s ka automatic `loading.js` dekho!
   - `/labs/unit-1/error-demo?crash=true` kholo aur `error.js` + `Try Again` button test karo!

---

## Exam / Viva Quick Questions (Revision)

1. **Q: App Router me kaunsi file route ko publicly accessible banati hai?**
   - **Ans:** `page.js` (bina `page.js` ke folder sirf ek non-routable directory rehti hai).
2. **Q: `error.js` file ke top par `"use client"` kyun likhna padta hai?**
   - **Ans:** Kyunki Next.js ka `error.js` React Error Boundary use karta hai, jo sirf Client Components me work karti hai (aur user `retry()` / `reset()` button par click kar sake).
3. **Q: `<a>` tag aur Next.js `<Link>` me kya farq hai?**
   - **Ans:** `<a>` poora browser page reload karta hai; `<Link>` client-side navigation + automatic prefetching karta hai bina reload ke.
4. **Q: Next.js 15/16 me dynamic route `params` kaise access karte hain?**
   - **Ans:** Component ko `async` banakar `const { id } = await params;` use karte hain, kyunki `params` ab ek Promise hai.
