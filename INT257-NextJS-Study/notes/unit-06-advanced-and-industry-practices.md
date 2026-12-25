# Unit VI: Advanced Next.js Features & Industry Practices

> **Course Outcome (CO6)**: Analyze scalable Next.js application practices based on industry standards.

---

## Part 1: Advanced Next.js Features

### 1. Parallel Routes (`@folder` Slots)
**Simple English:**
Parallel Routes let you render **two or more independent pages simultaneously** in the same layout — each with its own loading and error states!

**Hinglish:**
Socho ek Analytics Dashboard hai jisme left me `@team` aur right me `@revenue` ek hi screen par dikh raha hai — dono ka apna `loading.js` aur `error.js` alag ho sakta hai!
Slots ko `@` prefix se banate hain (`@team`, `@analytics`) — ye URL me add nahi hote!

```text
app/dashboard/
├── layout.js          # Props me { children, team, analytics } milte hain!
├── page.js
├── @team/
│   ├── page.js
│   └── default.js
└── @analytics/
    ├── page.js
    └── default.js
```

```jsx
// app/dashboard/layout.js
export default function Layout({ children, team, analytics }) {
  return (
    <div>
      {children}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <section>{team}</section>
        <section>{analytics}</section>
      </div>
    </div>
  );
}
```
*(Tip: `default.js` fallback ke liye zaroori hota hai jab hard reload par slot match na ho.)*

---

### 2. Proxy (`proxy.js` / formerly `middleware.js`)

> **Next.js 16 Note:** Next.js 16 me `middleware.ts/js` ka naam badal kar **`proxy.ts/js`** kar diya gaya hai (aur function name `export function proxy(request)`), jo request ko route tak pahunchne se pehle intercept karta hai!

**Use Cases:**
1. **Authentication redirect** (bina login `/dashboard` kholne par `/login` bhejna).
2. **Internationalization (i18n)** (user language detect karke `/en` ya `/hi` par bhejna).
3. **Custom Headers / A/B Testing / Rewrites**.

```js
// proxy.js (at project root, same level as app/)
import { NextResponse } from "next/server";

export function proxy(request) {
  const isLoggedIn = request.cookies.get("session");

  if (!isLoggedIn && request.nextUrl.pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
```

---

### 3. Intercepting Routes (`(.)`, `(..)`, `(...)`)
**Simple English:**
Intercepting Routes allow you to load another route **inside the current layout (like a modal)** when clicking a link, while still showing the **full dedicated page** if the user refreshes or shares the URL!

**Hinglish:**
Instagram ya Pinterest dekho:
- Feed me photo par click karo -> **Modal popup** khulta hai, par URL `/photo/123` ho jata hai!
- Ab us URL ko refresh karo ya kisi dost ko bhejo -> poora **dedicated photo page** khulta hai!
Iske liye special folder prefixes use hote hain:
- `(.)` — same level segment intercept karo
- `(..)` — ek level upar
- `(...)` — `app/` root se intercept karo

---

### 4. Edge Runtime vs Node.js Runtime

| Feature | Node.js Runtime (Default) | Edge Runtime (`export const runtime = "edge"`) |
| :--- | :--- | :--- |
| **Where it runs** | Central region servers (e.g., Mumbai / US) | Globally distributed CDN Edge nodes (user ke paas!) |
| **Cold Start** | Slightly slower | Ultra-fast (milliseconds) |
| **APIs Available** | Full Node.js (`fs`, `crypto`, Prisma TCP DB) | Limited Web Standard APIs (`fetch`, `Response`, `WebCrypto`) |
| **Best For** | Heavy DB queries, file processing, Auth | Geo-redirects, lightweight APIs, fast personalization |

```js
// Route handler or Page opt-in (when needed):
export const runtime = "edge";
```

---

### 5. Internationalization (i18n — Multi-language Apps)
App ko English (`/en/about`), Hindi (`/hi/about`), Spanish (`/es/about`) me dikhana:
1. Dynamic `[lang]` root segment banana: `app/[lang]/page.js`.
2. **Proxy (`proxy.js`)** se `Accept-Language` header check karke user ko sahi locale URL par redirect karna.
3. Server-side dictionary JSON files (`dictionaries/en.json`, `dictionaries/hi.json`) load karke UI text render karna (zero client bundle bloat!).

---

## Part 2: Industry Practices

### 1. Project Architecture
Large production apps me code clean rakhne ke popular patterns:
- **Route Groups `(marketing)`, `(dashboard)`**: Parentheses wale folders URL me nahi aate! Isse alag-alag sections ke liye alag layouts rakh sakte ho.
- **Private Folders `_components`, `_utils`**: Underscore wale folders ko App Router routing se exclude karta hai.
- **Data Access Layer (DAL)**: Database queries ko components me mix karne ke bajay ek dedicated `lib/dal/` folder me rakho with auth checks!

```text
app/
├── (marketing)/
│   ├── layout.js
│   └── page.js          ──► "/"
├── (app)/
│   ├── layout.js
│   └── dashboard/
│       └── page.js      ──► "/dashboard"
lib/
├── db.js                # Database singleton
├── auth.js              # Session helpers
└── validators.js        # Zod schemas
components/
└── ui/                  # Reusable buttons, cards, inputs
```

---

### 2. Component Organization
1. **Keep Client Components small & at the leaves**: Poora page `"use client"` mat banao; sirf interactive search bar ya like button ko client component banao.
2. **Composition Pattern**: Server Component ko Client Component ke `children` prop me pass kar sakte ho!
3. **Colocation**: Jo component sirf ek page me use ho raha hai, use usi route folder me `_components/` me rakho.

---

### 3. Security Best Practices
1. **`server-only` package**: Sensitive files (`lib/db.js`) ke top par `import "server-only";` lagao — agar koi galti se use Client Component me import karega toh build fail ho jayega (data leak impossible!).
2. **Never trust client input**: Har Server Action aur Route Handler me inputs validate karo (Zod) aur Auth + RBAC dobara check karo.
3. **Protect Secrets**: `.env*` gitignore me rakho; sirf non-secret config par `NEXT_PUBLIC_` lagao.
4. **Security Headers**: `next.config.mjs` me `X-Frame-Options`, `X-Content-Type-Options`, aur `Content-Security-Policy` headers set karo.

---

### 4. Testing Overview
Ek scalable Next.js app ko 3 levels par test kiya jata hai:
1. **Unit Testing** (**Vitest** / **Jest**): Pure helper functions, validators, utilities test karna.
2. **Component Testing** (**Vitest + React Testing Library**): Client Components click/render behaviour test karna.
3. **End-to-End (E2E) Testing** (**Playwright** / **Cypress**): Real browser chalakar poora flow test karna (e.g., Login -> Form submit -> Async Server Components -> Database update!).
   *(Note: Async Server Components ke liye E2E testing with Playwright sabse reliable hoti hai.)*
