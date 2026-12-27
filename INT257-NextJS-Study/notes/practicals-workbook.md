# INT257 Practicals Workbook (10 Labs — Quick Visual Guide)

> Har practical ka **Goal + Key Command/Code + 1-Line Viva**!

| # | Goal (EN + Hinglish) | Key Code / Command | Quick Viva Answer |
| :--- | :--- | :--- | :--- |
| **P1** | Next.js app create + `app/` & workflow | `npx create-next-app@latest my-app --js --tailwind --eslint --app` | Access `public/logo.png` as `"/logo.png"` (no `/public`). |
| **P2** | Nested, dynamic routes, layout, loading, error | `app/topics/[slug]/page.js` • `await params` • `error.js` (`retry`) | `error.js` needs `"use client"` for Error Boundary & button. |
| **P3** | Server vs Client fetch + SSR/SSG/ISR/CSR | `await connection()` inside `<Suspense>` vs `useEffect` | Check View Source (`Ctrl+U`): SSR has data in HTML; CSR doesn't. |
| **P4** | Caching & revalidation techniques | `"use cache"` • `revalidate: 30` • `revalidateTag("x", "max")` | `revalidatePath` clears 1 URL; `revalidateTag` clears all tagged pages. |
| **P5** | REST APIs with Route Handlers | `app/api/items/route.js` (`GET`, `POST`, `PATCH`, `DELETE`) | Same folder can't have both `page.js` and `route.js`. |
| **P6** | Forms, validation, file upload, Server Actions | `"use server"` • `useActionState` • `useOptimistic` • `<= 2MB` | Server validation is required because clients can bypass HTML checks. |
| **P7** | Database (Prisma ORM) + CRUD | `npx prisma init --datasource-provider sqlite` • `globalThis` | Singleton avoids "Too many connections" on dev hot reload. |
| **P8** | Auth, sessions, protected routes & RBAC | `bcryptjs` • `httpOnly` cookie • `proxy.js` + `requireUser()` | `httpOnly` prevents XSS JavaScript from stealing tokens. |
| **P9** | `next/image`, Metadata SEO, lazy loading | `<Image priority />` • `generateMetadata` • `next/dynamic` | `<Image>` improves **LCP** (compression/priority) & **CLS** (dimensions). |
| **P10** | Prod build, env, monitoring, logging, deploy | `npm run build && npm run start` • `instrumentation.js` • `standalone` | `NEXT_PUBLIC_` on a password leaks it into browser JS! |

---

## Quick Run & Test Commands
```bash
# Practice app (Unit I live labs already built!)
cd INT257-NextJS-Study/practice-app
npm install
npm run dev     # Dev server (http://localhost:3000)
npm run lint    # Check code
npm run build   # Production build (.next/)
npm run start   # Run prod server
```

### Quick `curl` Test for P5 REST API
```bash
curl http://localhost:3000/api/items
curl -X POST http://localhost:3000/api/items -H "Content-Type: application/json" -d '{"name":"Book"}'
curl -X DELETE http://localhost:3000/api/items/1
```
