# INT257 Practicals Workbook (All 10 Lab Experiments)

Ye workbook `INT257.pdf` me diye gaye **sabhi 10 Practicals / Experiments** ka step-by-step lab guide hai. Har practical me **Aim**, **Concept (Hinglish)**, **Code / Steps**, **How to Test**, aur **Quick Viva Question** diya gaya hai!

---

## Practical 1: Next.js App Creation, Project Structure & Workflow
- **Aim:** Create a Next.js application and explore the App Router-based project structure and development workflow.
- **Concepts (Hinglish):** `create-next-app` se project banana, `app/` vs `public/`, `layout.js`, `page.js`, aur `npm run dev` / `build` / `start` workflow samajhna.
- **Commands:**
  ```bash
  npx create-next-app@latest my-app --js --tailwind --eslint --app
  cd my-app
  npm run dev
  ```
- **Observation Checklist:**
  - `app/layout.js` me `<html>` aur `<body>` tags dekhein.
  - `app/page.js` me text change karke Fast Refresh dekhein.
  - `public/` me ek image daal kar `/image-name.png` se render karein.
- **Live Reference in Repo:** `practice-app/app/layout.js`, `practice-app/app/page.js`.
- **Viva Q:** `public/logo.png` ko code me kis path se access karte hain? → **Ans:** `"/logo.png"` (`public` nahi likhte).

---

## Practical 2: File-Based, Nested & Dynamic Routing with Layouts, Loading & Error UI
- **Aim:** Implement file-based, nested, and dynamic routing with layouts, navigation, loading, and error UI.
- **Steps:**
  1. Nested route: `app/dashboard/layout.js` + `app/dashboard/page.js` + `app/dashboard/settings/page.js`.
  2. Dynamic route: `app/topics/[slug]/page.js` reading `const { slug } = await params;`.
  3. Navigation: `<Link href="...">` aur Client component me `useRouter()`.
  4. Loading UI: `app/slow/loading.js` + simulated `setTimeout` delay in `app/slow/page.js`.
  5. Error UI: `app/risky/error.js` (`"use client"`, receiving `{ error, retry }`).
- **Live Reference in Repo:** `practice-app/app/labs/unit-1/` (all 5 routes already live!).
- **Viva Q:** `error.js` me `"use client"` kyun zaroori hai? → **Ans:** Kyunki React Error Boundaries aur `retry()` button clicks sirf Client Components me kaam karte hain.

---

## Practical 3: Server-Side vs Client-Side Data Fetching & Rendering Strategies
- **Aim:** Implement server-side and client-side data fetching and compare different rendering strategies (SSG, SSR, ISR, CSR).
- **Concepts (Hinglish):** Server Component me `async/await` seedha server par HTML banata hai (SEO best), jabki CSR browser me `useEffect` se data lata hai.
- **Lab Code Comparison:**
  - **SSR (Server-Side Dynamic):**
    ```jsx
    // app/ssr-demo/page.js
    import { Suspense } from "react";
    import { connection } from "next/server";

    async function ServerQuote() {
      await connection();
      const res = await fetch("https://dummyjson.com/quotes/random");
      const data = await res.json();
      return <p>{data.quote} — {data.author}</p>;
    }

    export default function SSRDemo() {
      return <Suspense fallback={<p>Loading quote...</p>}><ServerQuote /></Suspense>;
    }
    ```
  - **CSR (Client-Side):** `"use client"` + `useState` + `useEffect` fetching `/api/...` or public API.
- **How to Test:** Dono pages reload karke **View Page Source (`Ctrl+U`)** check karein — SSR HTML me quote text pehle se dikhega, CSR me sirf loading fallback dikhega!
- **Viva Q:** Kaunsi strategy marketing landing page ke liye best hai aur kyun? → **Ans:** **SSG**, kyunki page build time par ek baar ban kar instant serve hota hai.

---

## Practical 4: Caching & Revalidation Techniques
- **Aim:** Apply caching and revalidation techniques to manage and update application data efficiently.
- **Concepts (Hinglish):** Purana data fast dikhana (Caching) aur jab data badle tab naya version lana (Revalidation — time-based ya on-demand).
- **Key Code Patterns:**
  1. **Uncached:** `fetch(url, { cache: "no-store" })` → fresh on every request.
  2. **Cached (Static):** `fetch(url, { cache: "force-cache" })` or `"use cache"; cacheLife("hours");`.
  3. **Time-based ISR:** `fetch(url, { next: { revalidate: 30 } })` → refreshes after 30s.
  4. **On-Demand Revalidation:**
     ```js
     "use server";
     import { revalidatePath, revalidateTag } from "next/cache";
     export async function refreshCatalog() {
       revalidateTag("catalog", "max");
       revalidatePath("/catalog");
     }
     ```
- **How to Test:** Time-based ISR page par timestamp print karein; 30s ke andar refresh par same time aur 30s baad naya time check karein.
- **Viva Q:** `revalidatePath` aur `revalidateTag` me kya farq hai? → **Ans:** `revalidatePath` ek specific URL clear karta hai; `revalidateTag` us tag wale sabhi pages/queries ko across the app refresh karta hai.

---

## Practical 5: REST APIs Using Route Handlers & HTTP Methods
- **Aim:** Develop REST APIs using Route Handlers and perform operations using different HTTP methods (`GET`, `POST`, `PATCH`, `DELETE`).
- **Concepts (Hinglish):** `app/api/.../route.js` banakar bina alag Express server ke JSON backend banana.
- **Implementation:**
  - `app/api/items/route.js` → `GET` (list/filter) + `POST` (create with `201 Created`).
  - `app/api/items/[id]/route.js` → `GET` (single item), `PATCH` (update), `DELETE` (remove).
- **How to Test (`curl`):**
  ```bash
  curl http://localhost:3000/api/items
  curl -X POST http://localhost:3000/api/items -H "Content-Type: application/json" -d '{"name":"Notebook"}'
  curl -X DELETE http://localhost:3000/api/items/1
  ```
- **Viva Q:** Ek hi folder me `page.js` aur `route.js` saath me kyun nahi rakh sakte? → **Ans:** Kyunki dono same URL ke `GET` request ko handle karne ki koshish karenge (HTML vs JSON conflict).

---

## Practical 6: Forms with Validation, File Handling & Mutations Using Server Actions
- **Aim:** Implement forms with validation, file handling, and data mutations using Server Actions.
- **Concepts (Hinglish):** Form submit karne par manual `fetch('/api/...')` likhne ke bajay seedha `"use server"` function call karna, file validate karna, aur `useOptimistic` se instant UI update dikhana.
- **Components to Build:**
  1. `"use server"` action file validating inputs (`name`, `email`) with Zod and checking file size/type (`file.type`, `file.size <= 2MB`).
  2. Client form component using `useActionState(action, initialState)` to show field errors and `isPending` disabled state.
  3. `useOptimistic` list showing newly added items instantaneously while saving in background + `revalidatePath()`.
- **How to Test:** Empty input ya 3MB file submit karke validation errors verify karein, phir valid entry add karke instant UI update dekhein.
- **Viva Q:** Server Actions ke andar validation aur auth check kyun zaroori hai jabki form par `required` laga hai? → **Ans:** Kyunki HTML validation client par bypass ho sakti hai aur koi bhi direct `POST` request bhej sakta hai.

---

## Practical 7: Database Integration Using an ORM & CRUD Operations
- **Aim:** Connect a Next.js application with a database using an ORM (Prisma / Drizzle) and perform CRUD operations.
- **Concepts (Hinglish):** Raw SQL likhne ke bajay Prisma JS methods (`create`, `findMany`, `update`, `delete`) se database chalana aur `globalThis` singleton se dev connections bachana.
- **Setup Steps:**
  1. `npm install prisma @prisma/client`
  2. `npx prisma init --datasource-provider sqlite` (easiest local DB without external server!)
  3. Define `model Note` in `prisma/schema.prisma`, run `npx prisma migrate dev --name init`.
  4. Create singleton `lib/prisma.js` using `globalThis`.
  5. Build Server Actions / Route Handlers performing `create`, `findMany`, `update`, and `delete` with Zod validation.
- **How to Test:** UI se note add, edit, aur delete karein aur `npx prisma studio` khol kar database table me live changes dekhein!
- **Viva Q:** Next.js dev mode me `PrismaClient` ke liye Singleton pattern kyun use karte hain? → **Ans:** Hot Reload par baar-baar naye `PrismaClient` instances banne se "Too many connections" error aata hai; `globalThis` ek hi instance reuse karta hai.

---

## Practical 8: Authentication, Session Management, Protected Routes & RBAC
- **Aim:** Implement authentication, session management, protected routes, and role-based access control.
- **Concepts (Hinglish):** Password hash karna (`bcrypt`), HTTP-Only cookie me session rakhna, `proxy.js` + Server check se routes protect karna, aur role (`admin` vs `student`) check karna.
- **Architecture:**
  1. **Signup/Login:** Hash passwords with `bcryptjs`; verify credentials on server.
  2. **Session Cookie:** Sign JWT (`jose`) or create DB session ID and store in `httpOnly`, `sameSite: "lax"` cookie via `await cookies()`.
  3. **Proxy (`proxy.js`):** Redirect unauthenticated requests from `/dashboard/*` to `/login`.
  4. **Server Check + RBAC:** Verify cookie in `requireUser()` and enforce `user.role === "admin"` on `/admin` pages and admin Server Actions.
- **How to Test:** Bina login `/dashboard` kholne par `/login` redirect check karein, aur student account se `/admin` kholne par `403` / `/unauthorized` verify karein.
- **Viva Q:** Auth token `localStorage` ke bajay `httpOnly` cookie me kyun rakhte hain? → **Ans:** Taaki XSS attack se browser JavaScript (`document.cookie`) token chura na sake.

---

## Practical 9: Image Optimization, Metadata, Code Splitting & Lazy Loading for SEO
- **Aim:** Apply image optimization, metadata, code splitting, and lazy loading to improve application performance and SEO.
- **Concepts (Hinglish):** `<Image />` se fast WebP images, `Metadata API` se Google titles, aur `next/dynamic` se heavy widgets ko zaroorat padne par hi load karna.
- **Checklist:**
  1. Replace `<img>` with `<Image src="..." width={...} height={...} priority />`.
  2. Export `metadata` in `layout.js` and `generateMetadata({ params })` in dynamic pages.
  3. Add `app/robots.js` and `app/sitemap.js`.
  4. Lazy-load a heavy interactive component using `dynamic(() => import("./HeavyWidget"), { ssr: false })`.
- **How to Test:** Production build (`npm run build && npm run start`) par Chrome DevTools **Network** tab me dekhein ki heavy widget ka JS click karne par hi download hota hai, aur **Lighthouse** score check karein.
- **Viva Q:** `<Image />` kis Core Web Vital ko improve karta hai? → **Ans:** **LCP** (`priority` aur WebP compression se) aur **CLS** (fixed `width`/`height` space reserve karne se).

---

## Practical 10: Production Build, Deployment, Environment Config, Monitoring & Error Logging
- **Aim:** Build and deploy a production-ready Next.js application with environment configuration, monitoring, and error logging.
- **Concepts (Hinglish):** Optimized build banana, secrets ko `.env` me safe rakhna, aur live site par errors aur speed track karna.
- **Steps:**
  1. Configure `.env.local` vs production env variables (keep secrets without `NEXT_PUBLIC_`).
  2. Add `app/error.js`, `app/global-error.js`, and root `instrumentation.js` (`register()` + `onRequestError()`).
  3. Add `useReportWebVitals` client component to observe `LCP`, `INP`, `CLS`.
  4. Run `npm run lint && npm run build && npm run start` and verify zero errors.
  5. Deploy to **Vercel** (GitHub integration) or build a **Docker** container with `output: "standalone"`.
- **How to Test:** `npm run build` ki route table (`○`, `◐`, `ƒ`) check karein aur production mode (`npm run start`) par error trigger karke `error.digest` aur server log output verify karein.
- **Viva Q:** Agar kisi DB password ke aage `NEXT_PUBLIC_` laga dein toh kya hoga? → **Ans:** Wo browser JavaScript bundle me include hokar publicly leak ho jayega!
