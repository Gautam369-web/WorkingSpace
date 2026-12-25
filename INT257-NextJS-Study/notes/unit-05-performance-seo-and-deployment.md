# Unit V: Performance, SEO & Deployment

> **Course Outcome (CO5)**: Analyze application performance and deploy production-ready Next.js applications.
> **Linked Practicals**: Practical 9 & Practical 10

---

## Part 1: Performance and SEO

### 1. Image Optimization (`next/image`)
Normal HTML `<img>` tag badi 5MB PNG file bina resize kiye browser ko bhej deta hai -> site slow ho jati hai aur page jump (CLS - Cumulative Layout Shift) hota hai.

Next.js ka `<Image />` component automatically:
- Image ko chhote modern formats (**WebP / AVIF**) me convert karta hai.
- Device screen size ke hisaab se resize karta hai.
- **Lazy loading** karta hai (jab tak user scroll karke image tak na aaye, download nahi hoti!).
- `width` & `height` se layout jump rokta hai.

```jsx
import Image from "next/image";

export default function HeroBanner() {
  return (
    <Image
      src="/banner.png"      // public/banner.png
      alt="Course Banner"
      width={800}
      height={400}
      priority               // Sirf above-the-fold hero image ke liye!
    />
  );
}
```
*(External image URLs use karne ke liye `next.config.mjs` me `images: { remotePatterns: [...] }` add karna padta hai.)*

---

### 2. SEO Fundamentals & Metadata API

**SEO (Search Engine Optimization)** ka matlab hai aapki website Google search results me upar dikhe!
Next.js me SSR/SSG se Google ko poora HTML turant milta hai, aur **Metadata API** se `<title>`, `<meta description>`, aur OpenGraph social previews easily set hote hain:

#### A. Static Metadata
```jsx
// app/about/page.js
export const metadata = {
  title: "About INT257 | Next.js Study Portal",
  description: "Learn modern web development with Next.js App Router.",
};
```

#### B. Dynamic Metadata (`generateMetadata`)
Har blog post ya course ke liye alag title!
```jsx
// app/courses/[id]/page.js
export async function generateMetadata({ params }) {
  const { id } = await params;
  return {
    title: `Course ${id} | INT257`,
    description: `Detailed notes and practicals for ${id}`,
  };
}
```
**Bonus SEO Files in `app/`:**
- `app/robots.js` — search crawlers ko batata hai kya index karna hai.
- `app/sitemap.js` — Google ko aapke saare pages ki list deta hai.

---

### 3. Code Splitting & Lazy Loading

**Code Splitting:**
Next.js **automatically** har route ka JavaScript alag-alag split karta hai! Matlab `/about` page kholne par `/dashboard` ke heavy charts ka code download nahi hota.

**Manual Lazy Loading (`next/dynamic`):**
Agar ek hi page par koi bahut heavy component hai (jaise Map, PDF Viewer, ya Rich Text Editor) jo sirf button click par dikhana hai, toh use lazy load karo:

```jsx
"use client";
import { useState } from "react";
import dynamic from "next/dynamic";

// Ye component tab tak download nahi hoga jab tak showChart true na ho!
const HeavyChart = dynamic(() => import("./HeavyChart"), {
  loading: () => <p>Loading chart...</p>,
  ssr: false, // Browser-only libraries ke liye
});

export default function AnalyticsView() {
  const [showChart, setShowChart] = useState(false);
  return (
    <div>
      <button onClick={() => setShowChart(true)}>Show Chart</button>
      {showChart && <HeavyChart />}
    </div>
  );
}
```

---

### 4. Core Web Vitals (Performance Metrics)
Google in 3 metrics se site speed judge karta hai:
- **LCP (Largest Contentful Paint)**: Main content kitni jaldi screen par dikha (< 2.5s good). *Improve via: SSG/SSR, `priority` on hero image.*
- **INP (Interaction to Next Paint)**: Click karne par page kitni jaldi respond karta hai (< 200ms good). *Improve via: less client JS, Server Components.*
- **CLS (Cumulative Layout Shift)**: Load hote waqt buttons/text hilte toh nahi (< 0.1 good). *Improve via: `next/image` dimensions, `next/font`.*

---

## Part 2: Deployment

### 1. Production Build (`npm run build` vs `npm run dev`)
- **`npm run dev`**: Fast editing ke liye, compile on-the-fly, unoptimized, error overlays dikhata hai.
- **`npm run build`**:
  - Saare pages, routes, aur Type/Lint checks run karta hai.
  - JS/CSS minify aur bundle karta hai.
  - Static pages (`SSG`) pre-render karta hai.
  - Output `.next/` folder me save hota hai.
- **`npm run start`**: Built `.next/` app ko production mode me run karta hai!

---

### 2. Environment Configuration
- `.env.local` -> Local machine ke liye (Git me commit MAT karo!).
- `.env.production` -> Production defaults (no secrets!).
- Actual secrets (`DATABASE_URL`, `AUTH_SECRET`) hosting platform ke dashboard (Vercel / Cloud Run / Docker env) me set kiye jaate hain!

---

### 3. Deployment Platforms
1. **Vercel** (Zero-config): Next.js creators ka platform — GitHub push karte hi auto-deploy, preview URLs, edge network, ISR support out-of-the-box!
2. **Self-Hosting (Node.js / Docker / Cloud Run / AWS)**:
   - `next.config.mjs` me `output: "standalone"` add karke chhota Docker image bana sakte ho.
3. **Static Export (`output: "export"`)**:
   - Pure HTML/CSS/JS output (`out/` folder) — GitHub Pages / Netlify / S3 par host ho sakta hai (note: Server Actions & SSR nahi chalenge).

---

### 4. Performance Monitoring & Error Logging
Production me site live hone ke baad bugs aur slow pages track karne ke liye:
- **Performance Monitoring**:
  - Next.js `useReportWebVitals` hook (`next/web-vitals`) se real users ka LCP/CLS/INP track karna.
  - Vercel Speed Insights / Analytics / Lighthouse audits.
- **Error Logging**:
  - `app/error.js` (route-level crash) aur `app/global-error.js` (root layout crash catch karne ke liye).
  - Production error tracking tools like **Sentry**, **LogRocket**, ya **Datadog** + `instrumentation.js` hook server errors capture karne ke liye.

---

## Hands-On Practice Tasks (Unit V)

1. `practice-app` me ek page par `export const metadata = { title: "...", description: "..." }` set karo aur browser tab title check karo!
2. `next/dynamic` se ek component lazy-load karke dekho jab button click ho.
3. Terminal me `npm run build` chalakar output table read karo (`○ Static`, `ƒ Dynamic` symbols ka matlab samjho!).
