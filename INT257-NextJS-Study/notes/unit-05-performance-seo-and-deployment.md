# Unit V: Performance, SEO & Deployment

> **Course Outcome (CO5):** Analyze application performance and deploy production-ready Next.js applications.
> **Syllabus Coverage:**
> - **Chapter 9 — Performance and SEO:** Image Optimization, Metadata API, Code Splitting, Lazy Loading, SEO Fundamentals
> - **Chapter 10 — Deployment:** Production Build, Environment Configuration, Deployment Platforms, Performance Monitoring, Error Logging
> - **Practicals Covered:** Practical 9 & Practical 10

---

# Chapter 9: Performance and SEO

## 9.1 Image Optimization (`next/image`)

### Why Normal `<img>` Hurts Performance
Normal HTML `<img>` tag me 3 badi problems hoti hain:
1. Mobile user ko bhi desktop wali 4MB image download karni padti hai (slow + wasted data).
2. Purane formats (PNG/JPEG) modern **WebP / AVIF** se 2x–4x bade hote hain.
3. Image load hone se pehle height reserve na ho toh page text niche jump karta hai — ise **CLS (Cumulative Layout Shift)** kehte hain!

### How `<Image />` Solves Everything
Next.js ka `<Image />` component automatically:
- Image ko browser support ke hisaab se **AVIF / WebP** me convert karta hai.
- Screen size (`srcset`) ke mutabik resize karke serve karta hai.
- **Lazy loads** below-the-fold images (user scroll kare tabhi load hota hai).
- Reserves space (`width` & `height` or `fill`) taaki **zero layout shift** ho!

### Local Image vs Remote Image Examples

```jsx
// 1. Local Image (Static Import — width/height automatic!)
import Image from "next/image";
import heroImg from "@/public/hero.png";

export default function Hero() {
  return (
    <Image
      src={heroImg}
      alt="INT257 Course Banner"
      placeholder="blur"   // Blur preview jab tak image load ho!
      priority             // Above-the-fold (jo bina scroll kiye screen par pehle dikhe) turant load ho (improves LCP!)
    />
  );
}
```

```jsx
// 2. Remote Image (External URL) -> next.config.mjs me allow karna zaroori hai!
<Image
  src="https://images.unsplash.com/photo-123"
  alt="Developer Workspace"
  width={800}
  height={500}
/>
```

```js
// next.config.mjs
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};
export default nextConfig;
```

### Responsive `fill` Mode (Parent Container ke Fit)
```jsx
<div className="relative h-64 w-full">
  <Image
    src="/course.jpg"
    alt="Course thumbnail"
    fill
    sizes="(max-width: 768px) 100vw, 50vw"
    className="object-cover"
  />
</div>
```

---

## 9.2 Font Optimization (`next/font`)

External Google Fonts `<link>` tag lagane se network round-trip hota hai aur text pehle default font me dikh kar achanak badalta hai (**FOUT** — *Flash of Unstyled Text*).
`next/font/google` build time par fonts ko self-host kar leta hai — **zero external Google network request** aur **zero layout shift**:

```jsx
import { Geist } from "next/font/google";
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
```

---

## 9.3 Metadata API & SEO Setup

### Simple English
**Metadata** provides information about your page inside `<head>` (`<title>`, `<meta name="description">`, OpenGraph tags for WhatsApp/LinkedIn/X previews). Next.js's **Metadata API** generates these tags cleanly on the server!

### 1. Static Metadata & Title Templates
```jsx
// app/layout.js
export const metadata = {
  title: {
    default: "INT257 Study Portal",
    template: "%s | INT257 Portal", // Child page "Unit 5" -> "Unit 5 | INT257 Portal"
  },
  description: "Complete Next.js App Router learning hub.",
  openGraph: {
    title: "INT257 Study Portal",
    description: "Learn modern web development with Next.js.",
    type: "website",
  },
};
```

### 2. Dynamic Metadata (`generateMetadata`)
Har blog post ya course detail page ke liye database se title fetch karke `<title>` set karna:
```jsx
// app/courses/[id]/page.js
export async function generateMetadata({ params }) {
  const { id } = await params;
  const course = await getCourse(id);

  return {
    title: course ? course.title : "Course Not Found",
    description: course?.summary || "Course details",
  };
}
```

### 3. `robots.js` & `sitemap.js` (Search Crawler Guide)
- **`app/robots.js`:** Google ko batata hai kaunse pages crawl karne hain aur kaunse block (`/admin`, `/api`).
- **`app/sitemap.js`:** Google ko saare public URLs ki XML list deta hai taaki jaldi index hon!

```js
// app/robots.js
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] },
    sitemap: "https://my-site.com/sitemap.xml",
  };
}
```

```js
// app/sitemap.js
export default function sitemap() {
  return [
    { url: "https://my-site.com", lastModified: new Date(), priority: 1 },
    { url: "https://my-site.com/courses", lastModified: new Date(), priority: 0.8 },
  ];
}
```

---

## 9.4 Code Splitting & Lazy Loading

### Automatic Route-Based Code Splitting
Next.js me har route ka JavaScript **automatically alag bundle** hota hai!
- User `/about` par aaya → sirf `/about` ka JS download hoga.
- `/admin/analytics` ke heavy charts ka JS download nahi hoga!

### Manual Lazy Loading (`next/dynamic` & `<Suspense>`)
Agar ek hi page par koi bahut heavy Client Component hai (e.g., Chart, Map, Markdown Editor, Video Player) jo shuru me visible nahi hai (jaise modal kholne par dikhta hai), toh use `next/dynamic` se lazy-load karo:

```jsx
"use client";
import { useState } from "react";
import dynamic from "next/dynamic";

// Ye chunk tab tak browser me download NAHI hoga jab tak showEditor true na ho!
const RichTextEditor = dynamic(() => import("./RichTextEditor"), {
  loading: () => <p>Loading editor...</p>,
  ssr: false, // Useful when library uses `window` or `document` directly!
});

export default function PostCreator() {
  const [showEditor, setShowEditor] = useState(false);

  return (
    <div>
      <button onClick={() => setShowEditor(true)}>Open Rich Editor</button>
      {showEditor && <RichTextEditor />}
    </div>
  );
}
```

---

## 9.5 SEO Fundamentals & Core Web Vitals

### Why Next.js Ranks Well on Google (SEO)
1. **Pre-rendered HTML (SSR / SSG):** Crawlers ko turant complete text, headings, aur links milte hain bina client JS wait kiye.
2. **Semantic HTML:** `<header>`, `<nav>`, `<main>`, `<article>`, `<h1>`–`<h3>` hierarchy properly use karna.
3. **Structured Data (JSON-LD):** Google Rich Snippets *(search results me stars ⭐, price, ya FAQ dikhane ke liye)* `<script type="application/ld+json">` embed karna.
4. **Fast Core Web Vitals** (Google Ranking Signal!):

| Metric | Full Form | Target | How Next.js Improves It |
| :--- | :--- | :--- | :--- |
| **LCP** | Largest Contentful Paint *(main content load time)* | **< 2.5s** | SSG/ISR, Server Components, `<Image priority />` |
| **INP** | Interaction to Next Paint *(click responsiveness)* | **< 200ms** | Smaller JS via Server Components, `next/dynamic` |
| **CLS** | Cumulative Layout Shift *(visual stability)* | **< 0.1** | `<Image width/height>`, `next/font` |

---

# Chapter 10: Deployment, Monitoring & Error Logging

## 10.1 Production Build (`npm run build` & `npm run start`)

Development server (`npm run dev`) me Next.js pages ko on-the-fly compile karta hai aur debug tools chalata hai — isliye dev mode slow lagta hai. Production ke liye hamesha:

```bash
npm run build   # 1. Compiles, minifies JS/CSS, checks errors, prerenders static routes -> .next/
npm run start   # 2. Starts ultra-fast optimized Node.js production server!
```

### Understanding Build Output Symbols
```text
Route (app)
┌ ○ /                       -> Static (prerendered HTML at build time)
├ ◐ /labs/unit-1/slow-demo  -> Partial Prerender (static shell + streamed Suspense)
└ ƒ /api/courses            -> Dynamic (server-rendered on every request)
```

---

## 10.2 Environment Configuration

Different stages need different environments:
- **Development (`.env.local`):** Local test DB, verbose error logs, hot reload.
- **Preview / Staging:** Pull Request test environment with staging DB.
- **Production:** Live database, strict `AUTH_SECRET`, `NODE_ENV=production`, HTTPS cookies (`secure: true`).

**Rule:** Hosting platform ke Environment Variables UI (Vercel / Cloud Run / Docker `-e`) me production secrets set karein — `.env.local` kabhi Git me push na karein!

---

## 10.3 Deployment Platforms

### 1. Vercel (Recommended / Native Platform)
- GitHub repo connect karo → har `git push` par **automatic build + preview URL + global CDN**!
- ISR, Image Optimization, Edge/Proxy, aur Web Analytics bina extra config ke chalte hain.

### 2. Self-Hosting with Node.js or Docker (`output: "standalone"`)
Agar aapko AWS EC2, DigitalOcean VPS, Railway, ya Google Cloud Run par Docker container deploy karna ho:
`next.config.mjs` me `output: "standalone"` add karne se `.next/standalone/` me ek chhota self-contained Node server ban jata hai (poora `node_modules` copy nahi karna padta!).

```dockerfile
# Minimal Production Dockerfile Example
FROM node:22-alpine AS runner
WORKDIR /app
COPY .next/standalone ./
COPY .next/static ./.next/static
COPY public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

### 3. Static Site Hosting (`output: "export"`)
Agar poori app purely static hai (no SSR, no Server Actions, no Route Handlers), toh `output: "export"` set karke `out/` folder generate kar sakte ho aur GitHub Pages / Netlify / AWS S3 par free host kar sakte ho.

---

## 10.4 Performance Monitoring

Live hone ke baad kaise pata chalega site fast chal rahi hai ya nahi?
1. **Real User Monitoring (`useReportWebVitals`):**
   ```jsx
   "use client";
   import { useReportWebVitals } from "next/web-vitals";

   export function WebVitalsReporter() {
     useReportWebVitals((metric) => {
       // metric.name: "LCP", "INP", "CLS", "TTFB"
       console.log(metric.name, metric.value);
       // Send to analytics endpoint in production!
     });
     return null;
   }
   ```
2. **Lighthouse Audit (Chrome DevTools):** Performance, Accessibility, Best Practices, aur SEO score 0–100 measure karne ke liye.
3. **OpenTelemetry (`@vercel/otel`):** Server traces *(kaunsi DB query ya API kitna time le rahi hai — ye track karne ka standard tool)*.

---

## 10.5 Error Logging & Observability

*(**Observability** = live app ke logs, speed, aur errors par nazar rakhna.)* Production me crashes ko users se chupana aur developers ko turant alert bhejna zaroori hai:

1. **Client & Route Errors (`error.js` + `global-error.js`):**
   - Production me `error.message` generic hota hai security ke liye, par **`error.digest`** ek unique ID deta hai jisse aap server logs me exact stack trace dhoondh sakte ho!
   - `useEffect` ke andar error ko **Sentry** ya `/api/logs` par bhejo.
2. **Server Startup & Global Error Hook (`instrumentation.js`):**
   Project root par `instrumentation.js` banakar OpenTelemetry ya server error tracker (`onRequestError`) attach kar sakte ho:
   ```js
   // instrumentation.js (project root)
   export async function register() {
     // Initialize monitoring SDK (e.g., Sentry / OpenTelemetry) once on server start!
     console.log("Monitoring initialized on runtime:", process.env.NEXT_RUNTIME);
   }

   export async function onRequestError(err, request, context) {
     // Capture unhandled server/route errors automatically!
     console.error("Server Error:", {
       message: err.message,
       path: request.path,
       routeType: context.routeType,
     });
   }
   ```

---

## Common Mistakes & Debugging Traps

1. **Using `priority` on EVERY `<Image>`:** Only set `priority` on the 1–2 above-the-fold hero images; putting it on 20 images destroys lazy loading!
2. **Using `next/image` with external URLs without `remotePatterns`:** Throws an `Invalid src prop` runtime error.
3. **Testing performance in `npm run dev`:** Dev mode is unoptimized and compiles on demand. Always test speed with `npm run build && npm run start`!
4. **Ignoring `global-error.js`:** Regular `error.js` won't catch crashes thrown inside Root `app/layout.js`.

---

## Self-Test Exercises (With Answer Key)

1. **Q1:** Which Core Web Vital measures page jumpiness when images or fonts load late, and which Next.js features fix it?
2. **Q2:** You have a heavy 400KB PDF viewer component that is only opened when the user clicks "Preview PDF". How do you prevent it from slowing down initial page load?
3. **Q3:** What does `output: "standalone"` in `next.config.mjs` do?
4. **Q4:** What is `error.digest` in production `error.js`?

<details>
<summary>Click to Reveal Answer Key</summary>

1. **CLS (Cumulative Layout Shift)**. Fixed by **`next/image`** (explicit `width`/`height` or `fill`) and **`next/font`** (zero-shift font fallback metrics).
2. Use **`next/dynamic`** (`const PdfViewer = dynamic(() => import("./PdfViewer"), { ssr: false })`) and render it conditionally only when `isOpen` is true!
3. It builds a minimal, self-contained `.next/standalone` directory with only the necessary production files and minimal dependencies, ideal for lightweight Docker containers.
4. A secure hash identifier generated for server errors in production so sensitive stack traces aren't leaked to the browser, while developers can match the `digest` ID in server logs.

</details>

---

## Exam / Viva Quick Question Bank

1. **Q: List 4 optimizations performed automatically by `next/image`.**
   - **Ans:** (1) Converts to modern formats (WebP/AVIF), (2) Responsive resizing per viewport, (3) Built-in lazy loading, (4) Prevents CLS via aspect ratio/dimensions.
2. **Q: How does `generateMetadata` differ from static `export const metadata`?**
   - **Ans:** Static `metadata` is fixed at build time for static routes, whereas `generateMetadata` is an `async` function that receives `params`/`searchParams` to compute dynamic page titles and descriptions from a database or API.
3. **Q: What is the difference between `npm run dev` and `npm run build && npm run start`?**
   - **Ans:** `dev` compiles lazily on request with Fast Refresh and verbose debug overlays; `build` compiles/minifies/prerenders the entire app into `.next/`, and `start` serves that optimized production bundle.
4. **Q: Why is `instrumentation.js` used in Next.js?**
   - **Ans:** It runs setup logic once when the Next.js server starts (`register()`) to initialize observability tools (OpenTelemetry, Sentry) and can capture server request errors (`onRequestError()`).
