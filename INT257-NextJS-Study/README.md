# INT257: Modern Web Application Development — Complete Book & Practice Hub

Welcome! Ye folder aapka **complete textbook + hands-on practice workspace** hai **INT257 (Next.js App Router)** ke liye.
Har chapter **simple English + Hinglish** me likha gaya hai — real-life analogies, diagrams, line-by-line code walkthroughs, common debugging traps, self-test exercises (with answers), aur exam/viva question banks ke saath!

---

## Course Details (`INT257.pdf`)

| Item | Details |
| :--- | :--- |
| **Course Code & Title** | `INT257: Modern Web Application Development` |
| **Credits & Hours** | `L:2  T:0  P:2  Credits:3` (Session 2026-27) |
| **Framework** | **Next.js 16 (App Router)** |
| **Text Book** | *Modern Web Applications with Next.js* — Shubham Jain & Mathew Dony (AVA Publishing) |
| **Reference Book** | *Scalable Application Development with NestJS* — Pacifique Linjanja (Packt Publishing) |

---

## Course Outcomes (CO1 – CO6)

- **CO1:** Explain the architecture and routing mechanisms of Next.js applications.
- **CO2:** Apply rendering and data fetching strategies to develop responsive web applications.
- **CO3:** Apply full-stack features using APIs and Server Actions in Next.js.
- **CO4:** Demonstrate authentication and database operations in modern web applications.
- **CO5:** Analyze application performance and deploy production-ready Next.js applications.
- **CO6:** Analyze scalable Next.js application practices based on industry standards.

---

## Book Table of Contents (Read Chapter-by-Chapter)

| Chapter / Unit | Topics Included | Read File |
| :--- | :--- | :--- |
| **Chapter 0 (Preface)** | Client vs Server, HTTP Request/Response, Why React Alone Isn't Enough, Core Terms | [00-preface-react-to-nextjs-bridge.md](./notes/00-preface-react-to-nextjs-bridge.md) |
| **Unit I (Chapters 1–2)** | Intro, Features, Structure, App Router, Workflow, File/Dynamic/Nested Routing, Layouts vs Templates, `<Link>`, `useRouter`, `loading.js`, `error.js`, `not-found.js` | [unit-01-fundamentals-and-routing.md](./notes/unit-01-fundamentals-and-routing.md) |
| **Unit II (Chapters 3–4)** | SSR, SSG, ISR, CSR, Strategy Selection, Server vs Client Components, Fetch API, Client/Server Fetching, Streaming, Caching & Revalidation | [unit-02-rendering-and-data-fetching.md](./notes/unit-02-rendering-and-data-fetching.md) |
| **Unit III (Chapters 5–6)** | Route Handlers (`route.js`), REST APIs, HTTP Methods, Dynamic APIs, Req/Res, Server Actions, `useActionState`, Zod Validation, File Upload, `useOptimistic` | [unit-03-api-and-server-actions.md](./notes/unit-03-api-and-server-actions.md) |
| **Unit IV (Chapters 7–8)** | AuthN vs AuthZ, Password Hashing, Sessions (Stateful vs JWT), Cookies, Protected Routes, RBAC, ORM Basics, Singleton DB Connection, CRUD, Validation, `.env` | [unit-04-auth-and-database.md](./notes/unit-04-auth-and-database.md) |
| **Unit V (Chapters 9–10)** | `next/image`, `next/font`, Metadata API (`robots.js`, `sitemap.js`), Code Splitting, `next/dynamic`, Core Web Vitals, `next build`, Docker/Vercel, Monitoring & `instrumentation.js` | [unit-05-performance-seo-and-deployment.md](./notes/unit-05-performance-seo-and-deployment.md) |
| **Unit VI (Chapters 11–12)** | Parallel Routes (`@slot`), Proxy (`proxy.js`), Intercepting Routes, Edge vs Node Runtime, i18n, Architecture (DAL), Component Organization, Security, Testing (Vitest + Playwright) | [unit-06-advanced-and-industry-practices.md](./notes/unit-06-advanced-and-industry-practices.md) |
| **Lab Workbook** | Complete Step-by-Step Guide & Code for **All 10 Practicals** | [practicals-workbook.md](./notes/practicals-workbook.md) |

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

## How to Study & Practice

1. **Pehle Book Padho (`notes/`):** `Chapter 0` se start karke `Unit I` → `Unit VI` tak ek-ek unit padho.
2. **Self-Test Solve Karo:** Har chapter ke end me **Self-Test Exercises** aur **Viva Q&A** check karo.
3. **Practice App Me Experiment Karo (`practice-app/`):**
   ```bash
   cd INT257-NextJS-Study/practice-app
   npm install
   npm run dev
   ```
   Unit 1 ke interactive labs pehle se bane hain (`app/labs/unit-1/`); baaki units aap step-by-step practice karte hue build kar sakte ho!
