# Unit IV: Authentication, Authorization & Database Integration

> **Course Outcome (CO4)**: Demonstrate authentication and database operations in modern web applications.
> **Linked Practicals**: Practical 7 & Practical 8

---

## Part 1: Authentication and Authorization

### 1. Authentication vs Authorization (Bahut Important Difference!)

| Concept | Simple Meaning | Real-Life Analogy |
| :--- | :--- | :--- |
| **Authentication (AuthN)** | *"Aap kaun ho?"* (Verify identity via email/password, OTP, Google login) | Airport par **Passport & ID check** |
| **Authorization (AuthZ)** | *"Aap kya-kya kar sakte ho?"* (Permissions check) | Ticket dekh ke batana ki **Economy seat hai ya Business class / Cockpit** |

---

### 2. Session Management (Login Yaad Kaise Rakhte Hain?)

HTTP stateless hota hai — server bhool jata hai ki 1 second pehle kisne request bheji thi. Isliye **Sessions** use hote hain:

1. **Cookie-Based / Database Session (Stateful)**:
   - Login par server ek random `sessionId` database me save karta hai aur browser ko **HTTP-Only Cookie** bhejta hai.
   - Har next request me browser wo cookie automatically bhejta hai.
   - *Pros:* Server jab chahe user ko turant logout/revoke kar sakta hai.
2. **JWT (JSON Web Token) Session (Stateless)**:
   - Server user info (`{ userId, role }`) ko ek secret key se sign karke token banata hai aur HTTP-Only cookie me store karta hai.
   - *Pros:* Har request par DB check nahi karna padta; fast & scalable.

**Security Golden Rules (Hinglish):**
- Passwords ko **kabhi plain text me save mat karo** — hamesha hash karo (`bcrypt` or `argon2`).
- Session tokens ko `localStorage` ki jagah **`httpOnly: true, secure: true, sameSite: "lax"` cookies** me rakho (taaki XSS attack se token chori na ho!).

---

### 3. Protected Routes

Routes jinhe bina login ke koi nahi khol sakta (jaise `/dashboard`, `/profile`):

**Layer 1 — Proxy / Edge Check (`proxy.ts`)**:
Quick redirect agar session cookie missing ho:
```js
// proxy.js (Next.js 16)
import { NextResponse } from "next/server";

export function proxy(request) {
  const token = request.cookies.get("session")?.value;
  if (!token && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}
```

**Layer 2 — Server Component / Server Action Verification (MUST DO!)**:
Sirf Proxy par bharosa mat karo — actual `page.js` aur har Server Action me bhi verify karo ki session valid hai ya nahi!
```jsx
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;

  if (!session) {
    redirect("/login");
  }

  return <h1>Welcome to Protected Dashboard!</h1>;
}
```

*(Popular Libraries in Next.js: **Auth.js (NextAuth)**, **Clerk**, **Better Auth**, ya **Supabase Auth**.)*

---

### 4. Role-Based Access Control (RBAC)

Har user ko ek **role** milta hai: e.g., `"student"`, `"instructor"`, `"admin"`.

```jsx
// Example: Admin-only page check
const user = await getCurrentUser();

if (!user) {
  redirect("/login");
}
if (user.role !== "admin") {
  return <h1>403 Forbidden: Sirf Admin hi ye page dekh sakte hain!</h1>;
}
```
**Important:** API Routes aur Server Actions ke andar bhi role check lagana zaroori hai, sirf UI button hide karne se security nahi milti!

---

## Part 2: Database Integration

### 1. ORM Basics (Object-Relational Mapping)

**Simple English:**
An **ORM** lets you interact with your database using clean JavaScript/TypeScript objects and functions instead of writing raw SQL strings everywhere.

**Hinglish:**
Socho aapko Hindi aati hai aur Database ko sirf SQL (`SELECT * FROM users WHERE id = 1;`) aata hai. **ORM ek translator hai** jo aapke simple JavaScript code (`db.user.findUnique({ where: { id: 1 } })`) ko SQL me convert karta hai aur safe results wapas deta hai!
- **Popular ORMs in Next.js:** **Prisma**, **Drizzle ORM**, **Mongoose** (MongoDB).
- **Benefits:** SQL Injection se protection, auto-complete/type-safety, easy schema migrations!

---

### 2. Database Connectivity & Prisma Schema Example

Example `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql" // or "sqlite" for local learning!
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model Student {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  createdAt DateTime @default(now())
}
```

**Singleton Pattern (Next.js Dev Mode Tip!):**
`npm run dev` me hot-reload ki wajah se baar-baar naye DB connections khul sakte hain. Isliye ek shared `lib/prisma.js` singleton file banate hain taaki "Too many connections" error na aaye!

---

### 3. CRUD Operations with an ORM

| Operation | Meaning | Prisma Code Example |
| :--- | :--- | :--- |
| **Create** | Naya record insert | `await prisma.student.create({ data: { name: "Riya", email: "riya@example.com" } })` |
| **Read** | Data fetch | `await prisma.student.findMany()` or `findUnique({ where: { id: 1 } })` |
| **Update** | Existing record change | `await prisma.student.update({ where: { id: 1 }, data: { name: "Riya Sharma" } })` |
| **Delete** | Record remove | `await prisma.student.delete({ where: { id: 1 } })` |

---

### 4. Data Validation

Database me data bhejne se pehle **validation** zaroori hai (taaki empty email, galat type, ya negative price na save ho):
- Schema validation libraries like **Zod** use karte hain:
```js
import { z } from "zod";

const StudentSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 chars"),
  email: z.string().email("Invalid email format"),
});
```

---

### 5. Environment Variables (`.env` & Security!)

Passwords, DB URLs, aur API keys kabhi code me hardcode nahi karte — unhe `.env.local` me rakhte hain (aur `.gitignore` me add karte hain).

```env
# Server-only secrets (Browser me KABHI nahi jaate!)
DATABASE_URL="postgresql://user:pass@localhost:5432/int257"
AUTH_SECRET="super-secret-random-key"

# Public variables (Browser me accessible!)
NEXT_PUBLIC_APP_NAME="INT257 Study Portal"
```

**CRITICAL EXAM & REAL-WORLD RULE:**
- Bina `NEXT_PUBLIC_` wale variables **sirf Server Components / Route Handlers / Server Actions** me padhe ja sakte hain (`process.env.DATABASE_URL`).
- Agar kisi secret ke aage galti se `NEXT_PUBLIC_` laga diya, toh wo **browser bundle me leak** ho jayega!

---

## Hands-On Practice Tasks (Unit IV)

1. Ek mock RBAC check likho jahan `?role=student` aur `?role=admin` query params se alag-alag UI dikhe.
2. `.env.local` me `APP_SECRET` aur `NEXT_PUBLIC_SITE_TITLE` define karo aur check karo kaunsa Server Component me dikhta hai aur kaunsa Client Component me!
3. Prisma schema syntax likh ke ek `Course` model design karo (`id`, `code`, `title`, `credits`).
