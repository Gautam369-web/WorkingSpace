# Chapter 0: React to Next.js (1-Minute Visual Guide)

```mermaid
flowchart LR
  C["Client (Browser / Dining Table)"] -- "HTTP Request" --> S["Server (Kitchen + DB)"]
  S -- "Ready HTML / JSON" --> C
```

**EN:** React builds the **UI engine**. Next.js adds routing, server rendering, APIs, auth, and SEO — a **complete car**.
**Hinglish:** React = **car ka engine**. Next.js = **poori ready-to-drive car!**

## Why Plain React Alone Falls Short

| Plain React (CSR Only) | Next.js (Full-Stack) |
| :--- | :--- |
| Empty `<div id="root">` initially | Ready HTML from server (fast!) |
| Weak SEO | Strong Google SEO |
| Need `react-router` + separate Express | Routing + APIs + Server Actions built-in |
| No direct DB/secrets in browser | Server Components keep secrets safe! |

## 6 Terms = Whole Course

| Term | EN (5 words) | Hinglish (1 line) |
| :--- | :--- | :--- |
| **Rendering** | JSX turned into HTML | Screen page banana |
| **Hydration** | Attaching JS clicks to HTML | Sookhe HTML me jaan daalna |
| **Route Segment** | One piece of URL path | `/courses/1` me 2 parts |
| **Bundle** | Compressed JS/CSS package | Browser ke liye final packet |
| **REST API** | JSON endpoint URL (`/api/...`) | Frontend-Backend bridge |
| **ORM** | JS-to-SQL translator | Prisma JS ko SQL banata hai |

> **Next:** [Unit I — Fundamentals & Routing](./unit-01-fundamentals-and-routing.md)
