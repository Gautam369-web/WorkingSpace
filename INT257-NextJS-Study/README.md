# INT257: Modern Web Application Development (Next.js Study & Practice Hub)

Welcome! Ye folder aapka complete **study + hands-on practice workspace** hai **INT257 (Next.js App Router)** ke liye.
Har topic ko **simple English + Hinglish** me explain kiya gaya hai, real-life analogies aur working code ke saath, taaki aapko sirf ratta na maarna pade — balki concept dil se samajh aaye!

---

## Course Overview

| Item | Details |
| :--- | :--- |
| **Course Code & Title** | `INT257: Modern Web Application Development` |
| **Credits & Hours** | `L:2  T:0  P:2  Credits:3` (Session 2026-27) |
| **Main Framework** | **Next.js (App Router)** — React-based Full-Stack Framework |
| **Text Book** | *Modern Web Applications with Next.js* — Shubham Jain & Mathew Dony (AVA Publishing) |
| **Reference Book** | *Scalable Application Development with NestJS* — Pacifique Linjanja (Packt Publishing) |

---

## Course Outcomes (COs) — Simple Meaning

- **CO1**: Next.js ka architecture aur routing system (App Router, nested/dynamic routes) samajhna aur explain karna.
- **CO2**: Rendering strategies (SSR, SSG, ISR, CSR) aur data fetching (Server/Client, caching) use karke fast web apps banana.
- **CO3**: Full-stack features banana using REST APIs (Route Handlers), Forms, aur Server Actions.
- **CO4**: Authentication (login/sessions), Authorization (RBAC), aur ORM ke through Database CRUD operations implement karna.
- **CO5**: App performance optimize karna (`next/image`, Metadata/SEO, lazy loading) aur production build deploy karna with monitoring/logging.
- **CO6**: Advanced features (Parallel Routes, Proxy, Intercepting Routes, Edge Runtime, i18n) aur Industry Best Practices follow karna.

---

## Study Notes (Unit by Unit)

Click karke kisi bhi unit ke notes kholein:

| Unit | Topics Covered | Notes File | Status |
| :--- | :--- | :--- | :--- |
| **Unit I** | Fundamentals of Next.js, App Router, Project Structure, Routing, Layouts, Navigation, Loading & Error UI | [unit-01-fundamentals-and-routing.md](./notes/unit-01-fundamentals-and-routing.md) | Ready + Practice Live |
| **Unit II** | SSR, SSG, ISR, CSR, Strategy Selection, Server vs Client Components, Fetch API, Caching & Revalidation | [unit-02-rendering-and-data-fetching.md](./notes/unit-02-rendering-and-data-fetching.md) | Ready |
| **Unit III** | Route Handlers, REST APIs, HTTP Methods, Dynamic APIs, Server Actions, Validation, File Upload, Optimistic UI | [unit-03-api-and-server-actions.md](./notes/unit-03-api-and-server-actions.md) | Ready |
| **Unit IV** | AuthN vs AuthZ, Sessions, Protected Routes, RBAC, ORM Basics, DB CRUD, Validation, Env Variables | [unit-04-auth-and-database.md](./notes/unit-04-auth-and-database.md) | Ready |
| **Unit V** | Image Optimization, Metadata API, Code Splitting, Lazy Loading, SEO, Production Build, Deployment, Monitoring & Logging | [unit-05-performance-seo-and-deployment.md](./notes/unit-05-performance-seo-and-deployment.md) | Ready |
| **Unit VI** | Parallel Routes, Proxy (`proxy.ts`), Intercepting Routes, Edge Runtime, i18n, Architecture, Security, Testing | [unit-06-advanced-and-industry-practices.md](./notes/unit-06-advanced-and-industry-practices.md) | Ready |

---

## List of 10 Practicals / Lab Experiments (Checklist)

- [ ] **Practical 1**: Create a Next.js application and explore the App Router-based project structure and development workflow. *(Unit I)*
- [ ] **Practical 2**: Implement file-based, nested, and dynamic routing with layouts, navigation, loading, and error UI. *(Unit I)*
- [ ] **Practical 3**: Implement server-side and client-side data fetching and compare different rendering strategies in Next.js. *(Unit II)*
- [ ] **Practical 4**: Apply caching and revalidation techniques to manage and update application data efficiently. *(Unit II)*
- [ ] **Practical 5**: Develop REST APIs using Route Handlers and perform operations using different HTTP methods. *(Unit III)*
- [ ] **Practical 6**: Implement forms with validation, file handling, and data mutations using Server Actions. *(Unit III)*
- [ ] **Practical 7**: Connect a Next.js application with a database using an ORM and perform CRUD operations. *(Unit IV)*
- [ ] **Practical 8**: Implement authentication, session management, protected routes, and role-based access control. *(Unit IV)*
- [ ] **Practical 9**: Apply image optimization, metadata, code splitting, and lazy loading to improve application performance and SEO. *(Unit V)*
- [ ] **Practical 10**: Build and deploy a production-ready Next.js application with environment configuration, monitoring, and error logging. *(Unit V)*

---

## How to Run the Practice App (`practice-app/`)

```bash
cd INT257-NextJS-Study/practice-app
npm run dev
```

Browser me open karein: `http://localhost:3000`

### Study Method (Best Way to Learn)
1. **Ek Unit ek baar me padho** (notes folder se).
2. **`practice-app/` me file kholo** aur code dekho.
3. **Khud change karke experiment karo** (jaise naya route add karna, error trigger karna, ya API test karna).
4. **Har Unit ke end me diye "Practice Tasks" complete karo!**
