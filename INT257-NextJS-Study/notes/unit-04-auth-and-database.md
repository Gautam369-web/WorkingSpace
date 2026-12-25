# Unit IV: Authentication, Authorization & Database Integration

> **Course Outcome (CO4):** Demonstrate authentication and database operations in modern web applications.
> **Syllabus Coverage:**
> - **Chapter 7 — Authentication and Authorization:** Authentication Concepts, Session Management, Protected Routes, Authorization, Role-based Access Control
> - **Chapter 8 — Database Integration:** ORM Basics, Database Connectivity, CRUD Operations, Data Validation, Environment Variables
> - **Practicals Covered:** Practical 7 & Practical 8

---

# Chapter 7: Authentication and Authorization

## 7.1 Authentication Concepts (AuthN vs AuthZ)

### Simple English
- **Authentication (AuthN):** Verifying **who** the user is (e.g., logging in with email + password, OTP, or Google OAuth).
- **Authorization (AuthZ):** Verifying **what** an authenticated user is allowed to do (e.g., can a student delete another student's course? No — only an Admin can!).

### Hinglish Analogy: Airport Security
Socho aap flight pakadne airport gaye:
1. Gate par guard aapka **Passport / Aadhaar** check karta hai ki aap wahi insaan ho jo ticket par likha hai → **Authentication (AuthN)**.
2. Plane ke andar air-hostess aapka **Boarding Pass** dekh ke batati hai ki aap Economy seat par baith sakte ho, Business class ya Cockpit me nahi ja sakte → **Authorization (AuthZ)**!

### Common Authentication Methods
1. **Email + Password (Credentials):** Password ko database me kabhi plain text save mat karo! Save karne se pehle **One-Way Hash** + **Salt** *(password ke saath random characters milana taaki do users ke same password ka hash bhi alag bane)* lagao using **`bcrypt`** or **`argon2`**:
   ```js
   import bcrypt from "bcryptjs";

   // Signup ke waqt:
   const hashedPassword = await bcrypt.hash(plainPassword, 12);

   // Login ke waqt:
   const isMatch = await bcrypt.compare(enteredPassword, user.hashedPassword);
   ```
2. **OAuth 2.0 / Social Login ("Continue with Google / GitHub"):**
   - **Simple Hinglish:** User ko naya password yaad nahi rakhna padta! Aapki website Google/GitHub se poochti hai, Google user ki permission se verify karke safe token wapas bhejta hai.

---

## 7.2 Session Management

HTTP ek **stateless protocol** hai — matlab server har request ke baad bhool jata hai ki 2 second pehle kisne request bheji thi. **Session Management** server ko yaad dilata hai ki user logged in hai!

### Two Main Session Strategies

| Feature | Stateful Database Session | Stateless Signed JWT Cookie |
| :--- | :--- | :--- |
| **How it works** | Server generates random `sessionId`, saves `{ sessionId, userId, expiresAt }` in DB, sends `sessionId` in cookie | Server signs `{ userId, role, exp }` with `AUTH_SECRET` using `jose` and stores token in cookie |
| **Logout / Ban Speed** | **Instant** (just delete session row from DB) | Harder to revoke early before expiry |
| **DB Lookup per Request** | Yes (1 fast query) | No (just verify cryptographic signature!) |
| **Best Use Case** | Banking, SaaS dashboards needing instant session revocation | High-scale apps, simple auth flows |

### Why HTTP-Only Cookies Beat `localStorage`!
**Never store auth tokens in `localStorage`!** Agar site par koi **XSS (Cross-Site Scripting)** attack ho jaye *(matlab hacker koi fake JS script chalakar `localStorage.getItem("token")` padh le)* toh aapka token chori ho jayega.
Instead, store tokens/sessions in **HTTP-Only Cookies**:
```js
import { cookies } from "next/headers";

const cookieStore = await cookies();
cookieStore.set("session", signedToken, {
  httpOnly: true,                 // Browser JavaScript (document.cookie) ise padh nahi sakta!
  secure: process.env.NODE_ENV === "production", // Sirf HTTPS par bhejo
  sameSite: "lax",                // CSRF protection (kisi fake site se aapke naam par silent request bhejne se rokta hai)
  maxAge: 60 * 60 * 24 * 7,       // 7 days
  path: "/",
});
```

---

## 7.3 Protected Routes (Defense-in-Depth!)

Protected routes wo pages/APIs hote hain jinhe sirf logged-in users access kar sakte hain (e.g., `/dashboard`, `/profile`, `/api/orders`).

**Industry Golden Rule — Two-Layer Protection:**
Kabhi sirf ek jagah check lagakar mat chhodo! **2 layers** lagao:

### Layer 1: Optimistic Redirect in `proxy.js` (Fast Gatekeeper)
User ko bina login ke page load hone se pehle hi `/login` bhej do:
```js
// proxy.js (at project root)
import { NextResponse } from "next/server";

export function proxy(request) {
  const session = request.cookies.get("session")?.value;

  if (!session && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
```

### Layer 2: Real Verification in Data Access Layer / Server Component / Server Actions!
Proxy sirf cookie exist karti hai ya nahi check karta hai (or light check). **Actual session verification & DB user check** har Server Component, Server Action, aur Route Handler ke andar zaroor karo!

```jsx
// lib/auth.js
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function requireUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;

  if (!token) {
    redirect("/login");
  }

  const user = await verifySessionToken(token); // Verify signature/DB!
  if (!user) {
    redirect("/login");
  }
  return user;
}
```

```jsx
// app/dashboard/page.js
import { requireUser } from "@/lib/auth";

export default async function DashboardPage() {
  const user = await requireUser();
  return <h1>Welcome back, {user.name}!</h1>;
}
```

*(Popular Ready-Made Auth Solutions in Next.js: **Auth.js (NextAuth)**, **Better Auth**, **Clerk**, **Supabase Auth**.)*

---

## 7.4 Authorization & Role-Based Access Control (RBAC)

### Simple English
**RBAC (Role-Based Access Control)** assigns roles (such as `"student"`, `"instructor"`, `"admin"`) to users and checks permissions before allowing access to pages, APIs, or mutations.

### Hinglish Example: College Portal RBAC Matrix

| Action / Resource | `student` | `instructor` | `admin` |
| :--- | :---: | :---: | :---: |
| View Courses | Yes | Yes | Yes |
| Submit Assignment | Yes | No | Yes |
| Grade Assignment | No | Yes | Yes |
| Delete User / Change Roles | No | No | **Yes** |

### Implementing RBAC Helper (`lib/auth.js`)
```js
import { redirect } from "next/navigation";

export async function requireRole(allowedRoles) {
  const user = await requireUser();
  if (!allowedRoles.includes(user.role)) {
    redirect("/unauthorized"); // or throw/return 403 Forbidden
  }
  return user;
}
```

**Resource Ownership Check (IDOR Prevention!):**
*(**IDOR = Insecure Direct Object Reference** — matlab sirf URL me ID badal kar, jaise `/api/notes/42` se `/api/notes/43`, kisi doosre user ka private data dekh ya delete kar lena!)*
Sirf role check kaafi nahi hota — hamesha check karo ki user khud us data ka owner hai ya admin:
```js
// Inside Server Action / Route Handler:
const note = await prisma.note.findUnique({ where: { id: noteId } });
if (note.ownerId !== user.id && user.role !== "admin") {
  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}
```

---

# Chapter 8: Database Integration

## 8.1 ORM Basics (Object-Relational Mapping)

### Simple English
An **ORM (Object-Relational Mapper)** is a library that lets you query and manipulate relational database tables using **JavaScript/TypeScript objects and methods** instead of writing raw SQL strings manually.

### Hinglish Analogy: Language Translator
Socho aapko sirf JavaScript aati hai aur Database (PostgreSQL / MySQL / SQLite) sirf SQL samajhta hai (`INSERT INTO students (name) VALUES ('Riya');`).
**ORM ek smart translator hai!** Aap JavaScript me likhte ho:
```js
await prisma.student.create({ data: { name: "Riya" } });
```
Aur ORM automatically safe, parameterized SQL banakar database se baat kar leta hai!

### Benefits of Using an ORM (Prisma / Drizzle ORM)
1. **SQL Injection Protection:** *(SQL Injection = input box me SQL command daal kar DB hack karna.)* ORMs user input ko alag safe parameter ki tarah bhejte hain (**parameterized queries**), command ka hissa nahi banate.
2. **Schema & Migrations:** Ek central file me tables define karo, aur `migrate` command DB tables khud bana deti hai.
3. **Developer Productivity:** Auto-complete aur clear error messages milte hain.
4. **Database Portability:** SQLite se PostgreSQL par shift karna aasaan hota hai.

---

## 8.2 Database Connectivity & the Next.js Singleton Pattern

### Step 1: Prisma Schema Example (`prisma/schema.prisma`)
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql" // Or "sqlite" for quick local practice!
  url      = env("DATABASE_URL")
}

model Student {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  role      String   @default("student")
  createdAt DateTime @default(now())
}
```

### Step 2: Why the Singleton Pattern Is Mandatory in Next.js!
Jab aap `npm run dev` chalate ho, har file save karne par Next.js **Hot Reload** karta hai. Agar aap har reload par `new PrismaClient()` banayenge, toh thodi der me database bolega: **"FATAL: Too many connections!"**
Isliye `lib/prisma.js` me client ko `globalThis` par store karte hain:

```js
// lib/prisma.js
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ["error", "warn"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
```

*(Note on Serverless & Connection Pooling: Production platforms like Vercel deploy serverless functions that scale quickly; use a **connection pooler** — yaani baar-baar naya DB connection kholne ke bajay pehle se khule connections ko reuse karne wala manager — like PgBouncer / Prisma Accelerate / Neon pooled URL!)*

---

## 8.3 CRUD Operations with an ORM

Let's see all 4 CRUD operations cleanly implemented with Prisma:

### 1. CREATE (`create`)
```js
const newStudent = await prisma.student.create({
  data: {
    name: "Aarav Sharma",
    email: "aarav@college.edu",
  },
});
```

### 2. READ (`findMany`, `findUnique`)
```js
// Read all with sorting & pagination:
const students = await prisma.student.findMany({
  orderBy: { createdAt: "desc" },
  take: 10,
  skip: 0,
  select: { id: true, name: true, email: true }, // Never return password hashes!
});

// Read single record:
const oneStudent = await prisma.student.findUnique({
  where: { id: 1 },
});
```

### 3. UPDATE (`update`)
```js
const updated = await prisma.student.update({
  where: { id: 1 },
  data: { name: "Aarav Verma" },
});
```

### 4. DELETE (`delete`)
```js
await prisma.student.delete({
  where: { id: 1 },
});
```

---

## 8.4 Data Validation Before Database Writes

ORM schema sirf types check karta hai — **business rules** (valid email format, positive price, strong password) ke liye hamesha **Zod** validation lagao DB call se pehle!

```js
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const CreateStudentSchema = z.object({
  name: z.string().trim().min(2, "Name too short").max(60),
  email: z.string().trim().email("Invalid email address"),
});

export async function addStudent(rawInput) {
  const result = CreateStudentSchema.safeParse(rawInput);
  if (!result.success) {
    return { error: result.error.issues[0].message };
  }

  try {
    const student = await prisma.student.create({ data: result.data });
    return { student };
  } catch (err) {
    // Handle duplicate email error (Prisma code P2002)
    if (err.code === "P2002") {
      return { error: "Email already registered!" };
    }
    throw err;
  }
}
```

---

## 8.5 Environment Variables (`.env` & Security Rules)

Database URLs, JWT secrets, and third-party API keys must **NEVER** be hardcoded in source code! Put them in `.env.local` (which is ignored by `.gitignore`).

### File Priority Order in Next.js
1. `.env.development.local` / `.env.production.local` (highest priority for that mode)
2. `.env.local` (local overrides — **never commit to Git!**)
3. `.env.development` / `.env.production`
4. `.env` (default fallback values)

### The Golden Rule: Server-Only vs `NEXT_PUBLIC_`

```env
# 1. PRIVATE SECRETS (Sirf Server Components, Server Actions, Route Handlers me readable!)
DATABASE_URL="postgresql://postgres:secret@localhost:5432/int257"
AUTH_SECRET="a9f8c2d1...long-random-string"
STRIPE_SECRET_KEY="sk_live_..."

# 2. PUBLIC VARIABLES (Browser bundle me inline ho jaati hain — KISI BHI SECRET PAR MAT LAGAO!)
NEXT_PUBLIC_APP_NAME="INT257 Study Portal"
NEXT_PUBLIC_SUPPORT_EMAIL="help@int257.edu"
```

> **Danger Alert (Hinglish):** Agar aapne galti se `NEXT_PUBLIC_DATABASE_URL` ya `NEXT_PUBLIC_OPENAI_KEY` likh diya, toh Next.js build ke time us secret ko browser JS file me copy kar dega — aur koi bhi F12 DevTools khol ke aapka password chura lega!

---

## Common Mistakes & Debugging Traps

1. **Relying ONLY on `proxy.js` for security:** Always verify sessions & roles inside Server Components, Route Handlers, and Server Actions too (Defense-in-Depth).
2. **Returning `passwordHash` from `prisma.user.findMany()`:** Always use `select` or strip sensitive fields before returning data to Client Components or JSON APIs.
3. **Forgetting the Prisma Singleton in `lib/prisma.js`:** Exhausts database connections during `npm run dev` hot-reloads.
4. **Committing `.env.local` to GitHub:** Exposes all DB passwords and secret keys publicly! Always verify `.gitignore` contains `.env*`.

---

## Self-Test Exercises (With Answer Key)

1. **Q1:** A logged-in student tries to edit an instructor's course syllabus by hitting `PATCH /api/courses/5` directly. Does this violate **Authentication** or **Authorization**?
2. **Q2:** Why should a session cookie have `httpOnly: true` and `sameSite: "lax"`?
3. **Q3:** You access `process.env.API_SECRET_KEY` inside a `"use client"` component and get `undefined`. Why?
4. **Q4:** Why do we assign `PrismaClient` to `globalThis` in development?

<details>
<summary>Click to Reveal Answer Key</summary>

1. **Authorization (AuthZ)**! The student is already authenticated (logged in), but lacks the permission/role (`instructor`/`admin`) to perform that action.
2. `httpOnly: true` prevents client-side JavaScript (`document.cookie`) from stealing the cookie via XSS attacks; `sameSite: "lax"` protects against CSRF attacks from external websites.
3. Next.js strips all environment variables without the `NEXT_PUBLIC_` prefix from client bundles to protect secrets from leaking to the browser.
4. During `npm run dev`, Fast Refresh re-executes module imports frequently. Caching `PrismaClient` on `globalThis` prevents creating dozens of new database connections on every code edit.

</details>

---

## Exam / Viva Quick Question Bank

1. **Q: Differentiate between Authentication and Authorization with an example.**
   - **Ans:** Authentication verifies identity ("Who are you?", e.g., email/password login). Authorization checks permissions ("What are you allowed to do?", e.g., only an Admin can delete a user).
2. **Q: Compare Stateful Sessions vs Stateless JWTs.**
   - **Ans:** Stateful sessions store a session ID in the database/Redis and can be revoked instantly, at the cost of a DB lookup per request. Stateless JWTs encode user claims signed with a secret key, verifying without DB calls, though instant early revocation requires extra mechanisms (like short expiry + blocklist).
3. **Q: What is an ORM and how does it prevent SQL Injection?**
   - **Ans:** An ORM (Object-Relational Mapper, like Prisma or Drizzle) maps JS objects to database tables. It prevents SQL injection by automatically binding user inputs as safe parameterized query values rather than concatenating raw strings into SQL commands.
4. **Q: What is the difference between `.env` and `.env.local`?**
   - **Ans:** `.env` stores default non-secret configuration safe to share across environments, whereas `.env.local` stores machine-specific secrets (like local DB passwords) and must stay git-ignored.
