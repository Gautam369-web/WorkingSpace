# Unit I: Fundamentals of Next.js & Routing and Navigation

> **Course Outcome (CO1):** Explain the architecture and routing mechanisms of Next.js applications.
> **Syllabus Coverage:**
> - **Chapter 1 — Fundamentals of Next.js:** Introduction to Next.js, Features of Next.js, Project Structure, App Router, Development Workflow
> - **Chapter 2 — Routing and Navigation:** File-based Routing, Dynamic Routes, Nested Routes, Layouts, Navigation, Error and Loading UI
> - **Practicals Covered:** Practical 1 & Practical 2

---

# Chapter 1: Fundamentals of Next.js

## 1.1 Introduction to Next.js

### Simple English
**Next.js** is an open-source **full-stack React framework** created and maintained by **Vercel**. While React focuses only on building User Interface (UI) components, Next.js provides the complete structure, server capabilities, routing system, compiler, and optimizations required to build fast, scalable, production-ready web applications.

### Hinglish Intuition
Socho **React** sirf ek **powerful car engine** hai. Engine akele road par nahi chal sakta — uske liye aapko steering wheel (Routing), body & seats (Layouts/CSS), headlights (SEO), aur fuel tank (Backend API/Data fetching) khud lagane padte hain.
**Next.js** us React engine par bani **ek complete ready-to-drive luxury car** hai! Isme React ka power toh hai hi, saath me wo saare tools built-in hain jo ek real-world website banane ke liye chahiye hote hain.

### React (Library) vs Next.js (Framework)

| Comparison Point | Plain React (Vite / CRA) | Next.js (App Router) |
| :--- | :--- | :--- |
| **Category** | UI Library (sirf View layer) | Full-Stack Framework |
| **Rendering** | Client-Side Rendering (CSR) only | Server-Side (SSR), Static (SSG), ISR, Partial Prerendering, + CSR |
| **Routing** | External package (`react-router-dom`) | Built-in **File-system Routing** (`app/` folder) |
| **Backend API** | Alag Node/Express server banana padta hai | Built-in **Route Handlers** (`route.js`) & **Server Actions** |
| **SEO Support** | Poor by default (empty HTML shell) | Excellent (HTML server par render hota hai + Metadata API) |
| **Image & Font Opt.** | Manual setup | Built-in `<Image />` aur `next/font` |
| **Zero-Config Setup** | Manual bundling/routing setup | Turbopack, ESLint, Tailwind, TypeScript ready |

---

## 1.2 Features of Next.js (Khaas Baatein)

1. **App Router Architecture (`app/`):** Modern routing system built on **React Server Components (RSC)**, supporting shared nested layouts, streaming UI, and colocation of files.
2. **File-Based Routing:** Folder banao, `page.js` rakho — URL automatic ready! Koi manual `<Routes>` config nahi.
3. **Server Components by Default:** Components server par run hote hain, isliye browser ko kam JavaScript download karni padti hai → fast load time!
4. **Hybrid Rendering Strategies:** Ek hi app me kuch pages Static (SSG), kuch Dynamic (SSR), aur kuch Interactive (CSR) ho sakte hain.
5. **Full-Stack Features:** Same project ke andar REST APIs (**Route Handlers**) aur direct form backend functions (**Server Actions**) bana sakte ho.
6. **Automatic Code Splitting:** Har page sirf apne kaam ka JavaScript load karta hai; poora app ek baar me download nahi hota.
7. **Built-in Performance Optimizations:**
   - `next/image`: Automatic WebP/AVIF compression, resizing, aur lazy loading.
   - `next/font`: Google/local fonts without layout flicker (zero CLS).
   - `next/script`: Third-party scripts efficiently load karna.
8. **Built-in Error, Loading & 404 Conventions:** Sirf `loading.js`, `error.js`, aur `not-found.js` files banakar edge cases handle kar sakte ho.
9. **Turbopack Bundler:** Rust-based super-fast **bundler** (code ko combine aur browser-ready banane wala tool, Next.js 16 me default!) jo Instant Hot Reload deta hai.

---

## 1.3 Creating a Next.js Project & Project Structure

### How to Create a New Project
```bash
npx create-next-app@latest my-nextjs-app
```
CLI aapse kuch simple questions poochega (JavaScript/TypeScript, Tailwind CSS, ESLint, App Router, `src/` directory, Import alias `@/*`).

### Complete Project Structure (Line-by-Line Samjho)

```text
my-nextjs-app/
├── app/                     # MAIN APP ROUTER DIRECTORY (Sabhi routes & pages yahin!)
│   ├── layout.js            # Root Layout (<html> aur <body> tags yahin hote hain)
│   ├── page.js              # Home Page -> URL: "/"
│   ├── globals.css          # Global CSS styles (Tailwind CSS import)
│   └── favicon.ico          # Browser tab icon
├── public/                  # Static files (images, logos, PDFs) -> seedha "/" se serve hota hai
│   └── logo.png             # Access in code as: "/logo.png" (not "/public/logo.png"!)
├── node_modules/            # Installed npm dependencies (GitHub par push NAHI karte!)
├── .next/                   # Auto-generated build/dev cache (kabhi manually edit mat karo!)
├── next.config.mjs          # Next.js configuration (images remotePatterns, redirects, etc.)
├── package.json             # Dependencies & npm scripts ("dev", "build", "start", "lint")
├── eslint.config.mjs        # Code quality & Next.js best-practice lint rules
├── jsconfig.json            # Path alias config (e.g., "@/*" maps to root "./*")
└── .gitignore               # Tells Git to ignore node_modules/, .next/, .env*
```

### Important Folder Rules (Hinglish Tips)
- **`public/` folder rule:** Agar aapne `public/images/hero.png` rakha hai, toh code me `<img src="/images/hero.png" />` likhoge — URL me `public` shabd **nahi** likhte!
- **`@/*` Import Alias:** `import Navbar from "@/app/components/Navbar"` likhne se `../../../../` jaise messy relative paths se bach jaate ho!
- **Optional `src/` folder:** Kuch companies `app/` ko `src/app/` ke andar rakhti hain taaki root folder clean dikhe. Functionality 100% same rehti hai.

---

## 1.4 The App Router (`app/` Directory)

### Simple English
Next.js has two routing systems in its history:
1. **Pages Router (`pages/`):** The older system (Next.js 1–12). Every file inside `pages/` became a route, and data fetching required `getServerSideProps` / `getStaticProps`.
2. **App Router (`app/`):** The modern system (introduced in Next.js 13 and standard in Next.js 15/16). Built on **React Server Components**, it allows nested layouts, streaming loading states, `async/await` components, and colocated components inside route folders.

### Special Reserved Files Inside `app/`
App Router me kuch file names **reserved (fix)** hain — Next.js inka naam dekh kar khud samajh jata hai kya karna hai:

| Special File | Role / Purpose | Must Be Client? |
| :--- | :--- | :--- |
| `page.js` | Makes a route publicly accessible and renders its unique UI | No (Server by default) |
| `layout.js` | Shared UI wrapper (Navbar/Sidebar) preserved across child routes | No (Server by default) |
| `template.js` | Like `layout.js`, par har navigation par re-mount (fresh state) hota hai | No |
| `loading.js` | Instant loading skeleton/spinner using React `<Suspense>` | No |
| `error.js` | Error boundary that catches crashes inside the route segment | **YES (`"use client"`)** |
| `global-error.js` | Root-level error boundary catching errors inside Root `layout.js` | **YES (`"use client"`)** |
| `not-found.js` | Custom 404 UI shown when URL doesn't match or `notFound()` runs | No |
| `route.js` | Server-side REST API endpoint (`GET`, `POST`, etc.) | Server only |
| `default.js` | Fallback UI for unmatched Parallel Route slots (`@folder`) | No |

> **Golden Rule:** Same folder me `page.js` aur `route.js` **ek saath nahi** rakh sakte! Kyunki ek URL par browser ko HTML page chahiye ya API JSON response — conflict ho jayega!

---

## 1.5 Development Workflow

Ek professional Next.js developer ka daily workflow 4 commands par chalta hai:

1. **Development Mode (`npm run dev`):**
   - Server starts at `http://localhost:3000`.
   - **Fast Refresh:** Code save karte hi browser me turant changes dikhte hain bina component state khoye!
   - Detailed error overlay screen par dikhta hai debugging ke liye.
2. **Linting (`npm run lint`):**
   - Next.js ESLint rules check karta hai (jaise `<img>` ki jagah `<Image />` use karo, broken `<a>` ki jagah `<Link>`, React hook warnings).
3. **Production Build (`npm run build`):**
   - Saare routes compile karta hai, JS/CSS minify karta hai, static pages pre-render karta hai, aur `.next/` folder me optimized output banata hai.
   - Terminal me route table dikhti hai (`○ Static`, `◐ Partial Prerender`, `ƒ Dynamic`).
4. **Production Start (`npm run start`):**
   - Build ke baad production server run karta hai — real website ki speed check karne ke liye!

---

# Chapter 2: Routing and Navigation

## 2.1 File-Based Routing (Folder = Route)

### Simple English
In the App Router, **folders define URL segments**, and a **`page.js`** file inside a folder makes that path publicly accessible as a web page.

### Visual Mapping
```text
app/
├── page.js                ──►  https://site.com/
├── about/
│   └── page.js            ──►  https://site.com/about
└── contact/
    ├── page.js            ──►  https://site.com/contact
    └── ContactForm.js     ──►  (Not a URL! Safe helper component)
```

### Colocation Advantage (Hinglish)
*(**Colocation** ka matlab: helper files ko unke route folder ke paas hi rakhna.)* Notice `app/contact/ContactForm.js`! Kyunki iska naam `page.js` nahi hai, agar koi browser me `/contact/ContactForm` kholega toh **404 milega**. Iska fayda ye hai ki aap kisi page se jude components, CSS, ya helper functions usi folder ke andar safely rakh sakte ho!

### Bonus Folder Conventions (URL me nahi aate!)
1. **Route Groups `(folderName)`:** Parentheses wale folder URL se skip ho jaate hain!
   - `app/(auth)/login/page.js` → URL is **`/login`** (not `/(auth)/login`!).
   - *Use case:* Login/Signup pages ko alag layout dena bina URL badle!
2. **Private Folders `_folderName`:** Underscore se shuru hone wale folders ko Next.js completely routing se ignore karta hai (e.g., `app/dashboard/_components/`).

---

## 2.2 Nested Routes

Folders ke andar folders banakar aap multi-level nested URLs banate ho:

```text
app/
└── dashboard/
    ├── page.js                ──►  /dashboard
    ├── profile/
    │   └── page.js            ──►  /dashboard/profile
    └── settings/
        ├── page.js            ──►  /dashboard/settings
        └── security/
            └── page.js        ──►  /dashboard/settings/security
```

---

## 2.3 Dynamic Routes (`[id]`, `[...slug]`, `[[...slug]]`)

### Why Do We Need Dynamic Routes?
Socho aap ek e-commerce site (Amazon) ya LMS bana rahe ho jisme 10,000 courses ya products hain. Har item ke liye alag folder banana impossible hai!
Isliye hum **Square Brackets `[paramName]`** use karte hain jo kisi bhi value ko URL se dynamically catch kar leta hai.

### Types of Dynamic Routes

| Folder Pattern | Example URLs Matched | `await params` Value |
| :--- | :--- | :--- |
| `app/courses/[id]/page.js` | `/courses/1`, `/courses/int257` | `{ id: "int257" }` |
| `app/shop/[cat]/[id]/page.js` | `/shop/books/42` | `{ cat: "books", id: "42" }` |
| `app/docs/[...slug]/page.js` *(Catch-All)* | `/docs/a`, `/docs/a/b/c` *(NOT `/docs`)* | `{ slug: ["a", "b", "c"] }` |
| `app/docs/[[...slug]]/page.js` *(Optional Catch-All)* | `/docs`, `/docs/a`, `/docs/a/b` | `{}` or `{ slug: ["a", "b"] }` |

### Code Example (Next.js 15/16 Rule: `params` is a Promise!)

```jsx
// app/courses/[id]/page.js
import { Suspense } from "react";

async function CourseDetails({ params }) {
  // CRITICAL NEXT.JS 15/16 RULE: params ko await karna zaroori hai!
  const { id } = await params;

  return (
    <div>
      <h1>Course Code: {id}</h1>
      <p>Showing syllabus and notes for {id}.</p>
    </div>
  );
}

export default function CoursePage({ params }) {
  return (
    <Suspense fallback={<p>Loading course...</p>}>
      <CourseDetails params={params} />
    </Suspense>
  );
}
```
> **Hinglish Note:** Next.js 16 me `params` aur `searchParams` asynchronous Promises hote hain. Agar aap seedha `params.id` likhoge bina `await` ke, toh warning/error aayega. Aur `Cache Components` mode me `params` read karne wale component ko `<Suspense>` me wrap karna best practice hai!

---

## 2.4 Layouts (`layout.js`) vs Templates (`template.js`)

### Simple English
A **Layout** is UI shared across multiple routes. When a user navigates between child routes sharing the same layout, **React preserves the layout component**: it does not re-render, and any client state (like an input value, scroll position, or sidebar counter) stays intact!

### Visual Hierarchy (Component Tree)
Jab user `/dashboard/settings` kholta hai, Next.js components ko ek Russian-doll ki tarah nest karta hai:

```text
<RootLayout>                      (app/layout.js -> Top Navbar + Footer)
  <DashboardLayout>               (app/dashboard/layout.js -> Left Sidebar)
    <ErrorBoundary>               (error.js)
      <Suspense fallback={...}>   (loading.js)
        <SettingsPage />          (app/dashboard/settings/page.js)
      </Suspense>
    </ErrorBoundary>
  </DashboardLayout>
</RootLayout>
```

### Code Example: Root Layout & Nested Layout

```jsx
// 1. app/layout.js (Root Layout - MANDATORY)
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>My Website Navbar</header>
        <main>{children}</main>
        <footer>© 2026 INT257</footer>
      </body>
    </html>
  );
}
```

```jsx
// 2. app/dashboard/layout.js (Nested Layout - NO <html> or <body> tags!)
import Link from "next/link";

export default function DashboardLayout({ children }) {
  return (
    <div style={{ display: "flex", gap: "24px" }}>
      <aside>
        <Link href="/dashboard">Overview</Link>
        <Link href="/dashboard/settings">Settings</Link>
      </aside>
      <section>{children}</section>
    </div>
  );
}
```

### `layout.js` vs `template.js` (Exam Favorite Question!)
- **`layout.js`:** Navigation par **persist** rehta hai (state reset nahi hoti, animation dubara nahi chalti). 95% cases me yahi use hota hai.
- **`template.js`:** Har child navigation par **naya instance** mount hota hai (state reset hoti hai, `useEffect` dubara chalta hai, page-enter animations har click par chalte hain).

---

## 2.5 Navigation (Ek Page se Doosre Page Par Jaana)

Next.js me navigation ke **4 main ways** hain:

### 1. `<Link>` Component (Client-Side Navigation — Recommended!)
Normal HTML `<a href="/about">` browser ko poora page dobara reload karne par majboor karta hai (poora CSS/JS/Layout restart hota hai).
Next.js ka `<Link href="/about">`:
- **Soft Navigation:** Sirf naya route segment update hota hai — bina page refresh ke!
- **Automatic Prefetching:** Jab `<Link>` screen (viewport) me dikhta hai, Next.js background me us page ka data pehle se fetch kar leta hai taaki click karte hi page **instant** khule!

```jsx
import Link from "next/link";

export default function Nav() {
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/courses/int257">INT257</Link>
      {/* Dynamic query params example */}
      <Link href={{ pathname: "/search", query: { q: "nextjs" } }}>
        Search
      </Link>
    </nav>
  );
}
```

### 2. `useRouter()` Hook (Programmatic Navigation in Client Components)
Jab button click, login success, ya timer ke baad JavaScript code se redirect karna ho:
> **Warning:** App Router me hamesha `"next/navigation"` se import karein (`"next/router"` old Pages Router ka hai!).

```jsx
"use client";
import { useRouter } from "next/navigation";

export default function LoginButton() {
  const router = useRouter();

  function handleSuccess() {
    router.push("/dashboard");    // History me add karke navigate
    // router.replace("/dashboard"); // History replace (back button se wapas login par na aaye!)
    // router.back();                // Browser back button jaisa
    // router.refresh();             // Current route ka server data reload
  }

  return <button onClick={handleSuccess}>Go to Dashboard</button>;
}
```

### 3. `usePathname()` & Active Link Highlighting
Current URL path padhne ke liye (Client Component me, wrapped in `<Suspense>` when using Partial Prefetching):
```jsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ActiveLink({ href, label }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link href={href} style={{ fontWeight: active ? "bold" : "normal" }}>
      {label}
    </Link>
  );
}
```

### 4. `redirect()` Function (Server-Side Redirect)
Server Component ya Server Action ke andar se turant doosre page par bhejne ke liye:
```jsx
import { redirect } from "next/navigation";

export default async function SecretPage() {
  const isLoggedIn = false;
  if (!isLoggedIn) {
    redirect("/login");
  }
  return <h1>Secret Content</h1>;
}
```

---

## 2.6 Loading UI, Error UI & Not Found UI

### A. `loading.js` (Automatic Loading State)
Jab kisi route segment ka Server Component database ya API se data laane me time leta hai, Next.js us `page.js` ko automatically `<Suspense fallback={<Loading />}>` me wrap kar deta hai.
- **Instant Feedback:** User ko turant skeleton/spinner dikhta hai jab tak server data ready nahi hota.
- **Interruptible Navigation:** Agar loading chal rahi ho aur user kisi doosre link par click kare, toh browser wait nahi karta — turant naye link par chala jata hai!

```jsx
// app/courses/loading.js
export default function Loading() {
  return <div className="animate-pulse">Loading courses, please wait...</div>;
}
```

### B. `error.js` (Graceful Error Boundary)
Agar `page.js` me runtime error aa jaye, toh poori website crash hone (white screen) ke bajay sirf us segment ki jagah `error.js` dikhta hai — **Navbar aur Sidebar bilkul safe rehte hain!**

**Important Rules:**
1. `error.js` **MUST** have `"use client";` at line 1 (kyunki React Error Boundaries sirf Client Components me chalti hain).
2. Next.js 16 me `error.js` ko 2 useful props milte hain:
   - `error`: Thrown error object (`error.message` dev me actual msg dikhata hai; production me sensitive details hide karke generic message + `error.digest` log ID deta hai).
   - `retry`: Function to re-fetch and re-render the failed route segment! *(Older `reset()` clears client error state without re-fetching — Next.js 16 prefers `retry()`.)*
3. `error.js` apne **same folder ke `layout.js`** ke errors nahi pakad sakta (kyunki layout error boundary ke upar hota hai). Root layout ke errors pakadne ke liye `app/global-error.js` banate hain (jisme apna `<html>` aur `<body>` tag hona zaroori hai!).

```jsx
// app/courses/error.js
"use client";

export default function CourseError({ error, retry }) {
  return (
    <div style={{ border: "1px solid red", padding: "16px" }}>
      <h2>Something went wrong!</h2>
      <p>{error instanceof Error ? error.message : "Unknown error"}</p>
      <button onClick={() => retry()}>Try Again</button>
    </div>
  );
}
```

### C. `not-found.js` (404 Handling)
Do tareekon se trigger hota hai:
1. User koi aisa URL khole jo app me exist hi nahi karta.
2. Code ke andar aap explicitly `notFound()` call karein (e.g., course ID database me nahi mili):

```jsx
// app/courses/[id]/page.js
import { notFound } from "next/navigation";

async function CourseDetail({ params }) {
  const { id } = await params;
  const course = await findCourseById(id);

  if (!course) {
    notFound(); // Nearest not-found.js UI render karega with HTTP 404!
  }

  return <h1>{course.title}</h1>;
}
```

---

## Common Mistakes & Debugging Traps (Avoid These!)

1. **Forgetting `await params`:** Writing `const { id } = params;` instead of `const { id } = await params;`.
2. **Missing `"use client"` in `error.js` or hooks:** Using `useState`, `useRouter`, or creating `error.js` without `"use client"` causes a build error.
3. **Putting `<html>` & `<body>` in nested layouts:** Only the **Root** `app/layout.js` should render `<html>` and `<body>`.
4. **Using `<a>` for internal navigation:** Causes slow full-page reloads and loses client state! Always use `<Link>`.
5. **Importing `useRouter` from `"next/router"`:** In App Router, always import from `"next/navigation"`.

---

## Self-Test Exercises (With Answer Key)

1. **Q1:** Suppose you create `app/about/Banner.js` without a `page.js` inside `app/about/`. What happens if someone visits `/about`?
2. **Q2:** A user is on `/dashboard/profile` and clicks a `<Link>` to `/dashboard/settings`. Inside `app/dashboard/layout.js`, there is a search box with typed text. Will the text disappear?
3. **Q3:** You create `app/(admin)/users/page.js`. What is the actual URL in the browser?
4. **Q4:** What is the difference between `[...slug]` and `[[...slug]]`?

<details>
<summary>Click to Reveal Answer Key</summary>

1. **404 Not Found!** Only `page.js` makes a folder publicly routable. `Banner.js` stays safely private (colocated).
2. **No, the text stays!** Layouts preserve component state and do not unmount/remount across sibling child routes.
3. **`/users`** — Route Groups wrapped in parentheses `(admin)` are omitted from the URL!
4. `[...slug]` matches `/docs/a` and `/docs/a/b`, **not** `/docs`. `[[...slug]]` (double brackets) is optional catch-all, so it **also** matches `/docs`!

</details>

---

## Exam / Viva Quick Question Bank

1. **Q: Explain why Next.js App Router is preferred over Pages Router.**
   - **Ans:** App Router supports React Server Components by default (smaller client JS bundle), nested layouts that preserve state, streaming UI via `loading.js` / `<Suspense>`, colocated files, and Server Actions.
2. **Q: Can `page.js` and `route.js` exist in the same folder?**
   - **Ans:** No. Both handle incoming HTTP `GET` requests for the same URL path, creating an ambiguity between returning HTML (`page.js`) and returning raw/JSON data (`route.js`).
3. **Q: Why does `global-error.js` require its own `<html>` and `<body>` tags?**
   - **Ans:** Because `global-error.js` replaces the Root `app/layout.js` when the root layout itself crashes, so it must define the complete HTML document shell.
4. **Q: How does `<Link>` make navigation faster than `<a>`?**
   - **Ans:** `<Link>` performs client-side (soft) navigation updating only changed segments without reloading the page, and automatically prefetches linked routes in the background when they enter the viewport.
