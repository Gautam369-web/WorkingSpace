# INT257: Next.js — Visual Cheat Notes (EN + Hinglish)

> `INT257: Modern Web Application Development` (`L:2 T:0 P:2 Credits:3`)
> **Books:** *Modern Web Applications with Next.js* (Jain & Dony) • Ref: *NestJS* (Linjanja)
> **Rule:** React = **engine** • Next.js = **complete full-stack car** (Frontend + Backend + SEO)!

```mermaid
flowchart LR
  U1["U1: App Router"] --> U2["U2: SSR / SSG / ISR"]
  U2 --> U3["U3: API + Actions"]
  U3 --> U4["U4: Auth + ORM DB"]
  U4 --> U5["U5: SEO + Deploy"]
  U5 --> U6["U6: Proxy + Pro"]
```

## All Units in 1 Glance (Click Any File!)

| File | Core Idea (EN) | Core Idea (Hinglish) | Labs |
| :--- | :--- | :--- | :--- |
| **[00 Preface](./notes/00-preface-react-to-nextjs-bridge.md)** | Client vs Server + 6 key terms | Dining table (Browser) vs Kitchen (Server) | — |
| **[Unit I](./notes/unit-01-fundamentals-and-routing.md)** | `app/` routing, `[id]`, Layouts, `loading`/`error`/`not-found` | Folder + `page.js` = URL ready! | P1–P2 |
| **[Unit II](./notes/unit-02-rendering-and-data-fetching.md)** | SSG/ISR/SSR/CSR, RSC vs Client, `use cache`, revalidation | Page kab & kahan bane + smart data fetch | P3–P4 |
| **[Unit III](./notes/unit-03-api-and-server-actions.md)** | `route.js` REST API, `"use server"`, Zod, Upload, `useOptimistic` | Built-in backend APIs & direct forms | P5–P6 |
| **[Unit IV](./notes/unit-04-auth-and-database.md)** | AuthN/AuthZ, `httpOnly` cookie, RBAC, Prisma ORM, `.env` | Login security + SQL-safe DB CRUD | P7–P8 |
| **[Unit V](./notes/unit-05-performance-seo-and-deployment.md)** | `next/image`, Metadata, `next/dynamic`, Build, Vercel/Docker | Speed, Google SEO & live monitoring | P9–P10 |
| **[Unit VI](./notes/unit-06-advanced-and-industry-practices.md)** | `@slot`, `proxy.js`, Intercepting, Edge, i18n, DAL, Testing | Pro architecture, security & Playwright | — |
| **[Practicals](./notes/practicals-workbook.md)** | All 10 lab goals, key commands & 1-line Viva answers | Saare 10 practicals 1 page me! | P1–P10 |

## Run Practice App (Unit I Live!)

```bash
cd INT257-NextJS-Study/practice-app
npm install
npm run dev     # Open http://localhost:3000
```

*(CO1: Architecture & routing • CO2: Rendering & fetching • CO3: APIs & Server Actions • CO4: Auth & DB • CO5: Perf & deploy • CO6: Industry practices)*
