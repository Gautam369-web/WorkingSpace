# INT257: Learn Next.js from ZERO (So Simple Anybody Can Understand!)

Agar aapko abhi tak Next.js ke bade-bade shabd (`SSR`, `ISR`, `Server Actions`, `ORM`, `Proxy`, `Parallel Routes`) confusing lage — **koi baat nahi! Bilkul tension mat lo!**
Ye `README.md` ek **friendly teacher** ki tarah likha gaya hai. Is ek page ko shuru se aakhir tak padho, aur **INT257 ke saare 6 Units aur har topic** aasani se samajh aa jayenge!

---

## Step 0: Next.js Kya Hai? (1 Minute Me Samjho!)

- **React (`INT252`)** = Sirf **car ka engine** hai — powerful hai, par routing, backend API, login, database, aur Google SEO aapko alag se lagane padte hain.
- **Next.js (`INT257`)** = Us React engine par bani **poori ready-to-drive car!** Ek hi project me frontend screen bhi banti hai aur backend server/API/database bhi!

### Course Basic Info (`INT257.pdf`)
- **Course:** `INT257: Modern Web Application Development` (`L:2 T:0 P:2 Credits:3`)
- **Books:** *Modern Web Applications with Next.js* (Shubham Jain & Mathew Dony) • Ref: *Scalable Application Development with NestJS*
- **What you will learn (CO1–CO6):** Next.js folder routing → Fast ways to show pages & fetch data → Built-in Backend APIs & Forms → Login/Roles & Database → Speed, Google SEO & Going Live → Advanced Pro Features & Security!

---

## Step 1: 7 Scary Words ka Simple Meaning (Jargon Decoder)

| Word | Simple English + Hinglish Meaning |
| :--- | :--- |
| **Client (Browser)** | User ka phone ya laptop (restaurant ka **dining table**). |
| **Server** | Company ka 24/7 computer (restaurant ka **kitchen** — secret recipes/DB safe yahin rehte hain!). |
| **Rendering** | React code ko ready HTML page me badalna jo browser dikha sake. |
| **SEO** | Website ko Google search results me upar lane ke tareeke. |
| **Caching** | Baar-baar same kaam karne ke bajay result temporarily yaad rakhna (taaki site super fast ho!). |
| **Revalidation** | Purani saved (cached) copy ko refresh karke naya fresh data lana. |
| **ORM** | Ek translator (jaise Prisma) jo aapke simple JS code ko Database ki SQL bhasha me badalta hai. |

---

## How to Run the Practice App (3 Easy Steps)

```bash
cd INT257-NextJS-Study/practice-app
npm install
npm run dev
```

Browser me open karein: `http://localhost:3000` (Unit I ke sabhi live demos pehle se chal rahe hain!).

---

## Complete Syllabus — Har Ek Topic Simple Bhasha Me!

---

### UNIT I: Next.js Basics & Routing (Pages Banana)
> **Deep-Dive Chapters:** [Chapter 0 (Preface)](./notes/00-preface-react-to-nextjs-bridge.md) • [Unit I Full Book](./notes/unit-01-fundamentals-and-routing.md)

#### Part A: Fundamentals of Next.js
1. **Introduction & Features of Next.js:** React ke upar bana full-stack framework — built-in routing, server rendering, backend APIs, fast images/fonts, aur strong Google SEO!
2. **Project Structure:**
   - `app/` = Yahan aapke saare pages/URLs rehte hain.
   - `public/` = Photos/PDFs yahan rakho (`public/logo.png` ko code me `/logo.png` likhte hain!).
   - `package.json`, `next.config.mjs`, `.gitignore` = settings aur commands.
3. **App Router (`app/`):** Next.js ka modern system jisme special file names fix hain (`page.js`, `layout.js`, `loading.js`, `error.js`, `not-found.js`, `route.js`).
4. **Development Workflow:** `npm run dev` (code karo & live dekho) → `npm run lint` (galtiyan check) → `npm run build` (final fast version) → `npm run start` (chalao!).

#### Part B: Routing and Navigation
1. **File-Based Routing:** Folder banao + `page.js` daalo = URL ready! (`app/about/page.js` → `/about`). Bina `page.js` ke folder browser me nahi khulta.
2. **Nested Routes:** Folder ke andar folder (`app/dashboard/settings/page.js` → `/dashboard/settings`).
3. **Dynamic Routes (`[id]` / `[...slug]`):** 1,000 products ke liye 1,000 folders mat banao! Sirf `[id]/page.js` banao — `/products/1`, `/products/shoes` sab wahi sambhal lega! *(Next.js 15/16 rule: `const { id } = await params;`)*
4. **Layouts (`layout.js`):** Notebook ke **cover** jaisa — upar ka Navbar / left Sidebar har page par same rehta hai aur click karne par reset nahi hota! *(Note: `template.js` har click par fresh reset hota hai.)*
5. **Navigation:**
   - Normal clicks ke liye **`<Link href="...">`** (bina reload ke fast page switch!).
   - Button click / login ke baad code se bhejne ke liye **`useRouter()`** (or server par **`redirect()`**).
6. **Error & Loading UI:**
   - **`loading.js`:** Jab page data lane me time le, automatic loading skeleton dikhata hai.
   - **`error.js`:** Crash hone par white screen ki jagah friendly "Try Again" (`retry()`) box dikhata hai (`"use client"` zaroori!).
   - **`not-found.js`:** Galat URL par sundar 404 page!

---

### UNIT II: Page Kaise Banta Hai (Rendering) & Data Lana
> **Deep-Dive Chapter:** [Unit II Full Book](./notes/unit-02-rendering-and-data-fetching.md)

#### Part A: Rendering Strategies (Restaurant Ki 4 Styles!)
1. **SSG (Static Site Generation):** Subah hi 500 samosas bana kar rakh diye (`npm run build` par HTML 1 baar banta hai) — sabse fast! Best for Docs / About page.
2. **SSR (Server-Side Rendering):** Har customer ke liye fresh garam pizza (har visit par server fresh data laata hai) — Best for Dashboard / Live prices!
3. **ISR (Incremental Static Regeneration):** Har 1 minute me purane samosas hata ke naya batch — fast speed **aur** fresh data!
4. **CSR (Client-Side Rendering):** Customer khud browser me banata hai (`"use client"` + `useEffect`) — Best for charts / interactive widgets.
5. **Strategy Selection:** Static info = SSG, Blog/Products = ISR, Login/Cart/Live = SSR, Highly interactive widgets = CSR.

#### Part B: Data Fetching
1. **Server Components vs Client Components:**
   - Next.js me har component **by default Server** par chalta hai (passwords safe, browser fast!).
   - Jab `onClick`, `useState`, ya `useEffect` chahiye — sirf tab top par **`"use client"`** likho!
2. **Fetch API & Server-Side Fetching:** Server Component seedha `async/await fetch(...)` kar sakta hai — `useEffect` nahi chahiye! (Multiple independent fetches ko `Promise.all` se ek saath bhejo.)
3. **Client-Side Fetching:** Jab search box me typing par browser se live data lana ho (`useEffect` / SWR / React Query).
4. **Caching & Revalidation:**
   - Next.js 15/16 me `fetch()` default fresh (uncached) hota hai.
   - Cache karna ho toh `"use cache"` / `force-cache` / `revalidate: 60` lagao.
   - Admin data badalte hi turant refresh karne ke liye **`revalidatePath()`**, **`revalidateTag(..., "max")`**, ya **`updateTag()`** use karo!

---

### UNIT III: Built-in Backend APIs & Forms (Server Actions)
> **Deep-Dive Chapter:** [Unit III Full Book](./notes/unit-03-api-and-server-actions.md)

#### Part A: API Development
1. **Route Handlers (`route.js`):** Alag Express server mat banao! `app/api/courses/route.js` banao aur JSON API ready! *(Rule: Same folder me `page.js` aur `route.js` saath mat rakho.)*
2. **REST APIs & HTTP Methods:**
   - **`GET`** = Data padho | **`POST`** = Naya banao | **`PUT`** = Poora badlo | **`PATCH`** = Thoda sa badlo | **`DELETE`** = Hatao.
3. **Dynamic Route Handlers:** `/api/courses/[id]/route.js` kisi ek item ko read/update/delete karne ke liye.
4. **Request & Response Handling:** Request se JSON (`await req.json()`), URL `?q=...`, headers, aur cookies padho; response me `NextResponse.json(..., { status: 201 })` bhejo!

#### Part B: Forms and Server Actions
1. **Server Actions (`"use server"`):** Form submit karne par manually `fetch('/api/...')` likhne ki zaroorat nahi — `<form action={myServerFunction}>` seedha backend server function call kar deta hai!
2. **Form Handling:** React ke `useActionState` se loading (`isPending`) aur server error messages aasani se dikhao.
3. **Form Validation:** Server par input **Zod** se zaroor check karo (HTML `required` bypass ho sakta hai!).
4. **File Upload:** `formData.get("file")` se file receive karo — size (e.g. max 2MB) aur type (PDF/PNG) check karo! *(Live server par S3/Cloudinary/Blob use karte hain.)*
5. **Data Mutations & Optimistic UI (`useOptimistic`):** Instagram Like button ki tarah — click karte hi screen par **turant** change dikha do, aur background me server save hone do!

---

### UNIT IV: Login Security (Auth) & Database
> **Deep-Dive Chapter:** [Unit IV Full Book](./notes/unit-04-auth-and-database.md)

#### Part A: Authentication & Authorization
1. **Authentication (AuthN) vs Authorization (AuthZ):**
   - **AuthN:** *"Aap kaun ho?"* (Airport par Passport check — Email/Password/Google login). Passwords hamesha **hash** (`bcrypt`) karke rakho!
   - **AuthZ:** *"Aap kya kar sakte ho?"* (Boarding pass check — student sirf dekh sakta hai, admin delete kar sakta hai).
2. **Session Management:** Server login yaad rakhne ke liye **Database Session ID** ya **JWT token** banata hai aur usse safe **`httpOnly` cookie** me store karta hai (`localStorage` me kabhi nahi!).
3. **Protected Routes:** Bina login `/dashboard` kholne wale ko `/login` bhejo — **2 layers** lagao (`proxy.js` redirect + Server Page/Action me real verification!).
4. **Role-Based Access Control (RBAC):** Har user ka role (`student`, `instructor`, `admin`) check karo, aur check karo ki user sirf *apna* data edit/delete kar raha ho!

#### Part B: Database Integration
1. **ORM Basics:** SQL (`SELECT * FROM...`) ke bajay simple JS code (`prisma.student.findMany()`) likho — **Prisma** jaise ORM SQL Injection hacks se bhi bachate hain!
2. **Database Connectivity (Singleton):** Dev mode hot-reload par 100 DB connections khulne se bachne ke liye `globalThis` singleton use karo.
3. **CRUD Operations:** **C**reate (`create`), **R**ead (`findMany`/`findUnique`), **U**pdate (`update`), **D**elete (`delete`).
4. **Data Validation & Environment Variables (`.env.local`):**
   - DB save se pehle Zod se check karo.
   - Passwords/DB URLs `.env.local` me rakho (GitHub par kabhi push mat karo!).
   - **SUPER IMPORTANT:** Secret variable ke aage **`NEXT_PUBLIC_`** KABHI mat lagao, warna wo browser me leak ho jayega!

---

### UNIT V: Speed, Google SEO & Putting App Live
> **Deep-Dive Chapter:** [Unit V Full Book](./notes/unit-05-performance-seo-and-deployment.md)

#### Part A: Performance and SEO
1. **Image Optimization (`next/image`):** `<Image />` photo ko chhota (WebP/AVIF), responsive, aur lazy-load karta hai — page hilta nahi! (`next/font` fonts ko fast banata hai.)
2. **Metadata API & SEO:** `export const metadata = { title, description }` (aur dynamic pages par `generateMetadata`) se Google search title aur WhatsApp preview set hote hain! Saath me `robots.js` aur `sitemap.js` add karte hain.
3. **Code Splitting & Lazy Loading:** Har page sirf apna code load karta hai; heavy widgets (charts/PDF viewer) ko **`next/dynamic`** se tabhi load karo jab user click kare!
4. **SEO Fundamentals & Core Web Vitals:** Google 3 scores dekhta hai — **LCP** (load speed < 2.5s), **INP** (click response < 200ms), aur **CLS** (screen stability < 0.1).

#### Part B: Deployment
1. **Production Build:** `npm run build` fast minified version `.next/` me banata hai; `npm run start` usse chalata hai.
2. **Environment Configuration:** Local (`.env.local`) alag, Live server ke secrets hosting dashboard me alag!
3. **Deployment Platforms:** **Vercel** (sabse easy, GitHub push = live!), **Docker** (`output: "standalone"`), ya Static Host (`output: "export"`).
4. **Performance Monitoring & Error Logging:** `useReportWebVitals` se real user speed dekho, aur `error.js` / `global-error.js` / **`instrumentation.js`** (+ Sentry / OpenTelemetry) se live errors pakdo (`error.digest` server logs match karta hai!).

---

### UNIT VI: Pro Features & Real Company Practices
> **Deep-Dive Chapter:** [Unit VI Full Book](./notes/unit-06-advanced-and-industry-practices.md)

#### Part A: Advanced Next.js Features
1. **Parallel Routes (`@folder`):** Ek hi screen par 2 independent panels (jaise `@team` aur `@analytics`) dikhao — ek me loading/error ho toh doosra chalta rehta hai!
2. **Proxy (`proxy.js` — Next.js 16 me `middleware.js` ka naya naam!):** Security guard ki tarah har request ko route tak pahunchne se pehle check karke redirect/rewrite/header laga sakte ho.
3. **Intercepting Routes (`(.)`, `(..)`, `(...)`):** Instagram photo jaisa — feed se click karo toh **Modal popup** khule, aur URL refresh karo toh **poora page** khule!
4. **Edge Runtime vs Node Runtime:** Node Runtime full server features (DB, files) deta hai; Edge Runtime globally CDN par ultra-fast chalta hai par limited APIs deta hai. *(Next.js 16 me routes default Node runtime use karte hain.)*
5. **Internationalization (i18n):** Multi-language app (`/en`, `/hi`) — `proxy.js` language detect kare aur server JSON dictionary text dikhaye!

#### Part B: Industry Practices
1. **Project Architecture:** Route Groups `(marketing)` (URL me nahi aata!), private folders `_components`, aur ek central **DAL (Data Access Layer)** jahan auth + DB checks ek jagah hon.
2. **Component Organization:** `"use client"` jitna chhota aur leaf-level ho sake rakho; Server Component ko Client Component ke `children` me pass karo.
3. **Security Best Practices:** Backend files me `import "server-only"`, har API/Action me auth + Zod validation, XSS prevention, aur security headers (CSP, `X-Frame-Options`).
4. **Testing Overview:** Small functions ke liye **Vitest**, client buttons ke liye **React Testing Library**, aur poore real-browser flow ke liye **Playwright (E2E)**.

---

## All 10 Lab Practicals (Simple Checklist)
Detailed code & viva questions: **[notes/practicals-workbook.md](./notes/practicals-workbook.md)**

- [ ] **P1:** Next.js app banana aur `app/` folder + workflow samajhna
- [ ] **P2:** Nested, dynamic routes, layouts, `loading.js` & `error.js`
- [ ] **P3:** Server vs Client fetching & SSG/SSR/ISR comparison
- [ ] **P4:** Caching & revalidation techniques apply karna
- [ ] **P5:** REST APIs (`GET`, `POST`, `PATCH`, `DELETE`) with Route Handlers
- [ ] **P6:** Forms, validation, file upload & mutations with Server Actions
- [ ] **P7:** Database (ORM Prisma) connect karke CRUD operations
- [ ] **P8:** Login/Auth, sessions, protected routes & RBAC
- [ ] **P9:** `next/image`, Metadata SEO, code splitting & lazy loading
- [ ] **P10:** Production build, env config, monitoring, logging & deploy

---

## Where Are All Files Located?

| What You Want | File Link |
| :--- | :--- |
| Complete easy intro | [00-preface-react-to-nextjs-bridge.md](./notes/00-preface-react-to-nextjs-bridge.md) |
| Unit I (Full examples + Viva) | [unit-01-fundamentals-and-routing.md](./notes/unit-01-fundamentals-and-routing.md) |
| Unit II (Full examples + Viva) | [unit-02-rendering-and-data-fetching.md](./notes/unit-02-rendering-and-data-fetching.md) |
| Unit III (Full examples + Viva) | [unit-03-api-and-server-actions.md](./notes/unit-03-api-and-server-actions.md) |
| Unit IV (Full examples + Viva) | [unit-04-auth-and-database.md](./notes/unit-04-auth-and-database.md) |
| Unit V (Full examples + Viva) | [unit-05-performance-seo-and-deployment.md](./notes/unit-05-performance-seo-and-deployment.md) |
| Unit VI (Full examples + Viva) | [unit-06-advanced-and-industry-practices.md](./notes/unit-06-advanced-and-industry-practices.md) |
| All 10 Lab Practicals Workbook | [practicals-workbook.md](./notes/practicals-workbook.md) |
