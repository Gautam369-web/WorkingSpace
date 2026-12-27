# Unit IV: Auth & Database Integration (Visual Notes)

> **CO4** • **Practicals:** P7 & P8

```mermaid
flowchart LR
  U["User Login"] --> A["AuthN (Who?)"]
  A --> CK["HTTP-Only Session Cookie"]
  CK --> P["Proxy + Server Verify"]
  P --> Z["AuthZ / RBAC (Allowed?)"]
  Z --> DB["ORM (Prisma) -> DB"]
```

---

## Part A: Authentication & Authorization

### 1. AuthN vs AuthZ (Airport Analogy!)

| Term | Question | Analogy |
| :--- | :--- | :--- |
| **AuthN (Authentication)** | *"Who are you?"* | Passport check at gate (Email/Pass, **OAuth 2.0** Google login) |
| **AuthZ (Authorization)** | *"What can you do?"* | Boarding pass (Economy vs Cockpit / Admin) |

- **Passwords:** NEVER plain text! Hash + random **salt** using `bcrypt` / `argon2`:
  `const hash = await bcrypt.hash(pass, 12);` • `await bcrypt.compare(pass, hash);`

### 2. Sessions & HTTP-Only Cookies

| Strategy | Stored Where | Instant Logout? | DB Hit / Request |
| :--- | :--- | :---: | :---: |
| **Stateful DB Session** | DB / Redis (`sessionId`) | **Yes** | 1 fast lookup |
| **Stateless JWT Cookie** | Signed token (`jose`) | Harder (wait expiry) | 0 (verify signature) |

- **Why NOT `localStorage`?** XSS scripts can steal it! Use cookies:
  `{ httpOnly: true, secure: true, sameSite: "lax" }` *(blocks JS theft & CSRF fake-site requests!)*

### 3. Protected Routes (2-Layer Defense-in-Depth!)
1. **Layer 1 (`proxy.js`):** Fast redirect `/dashboard` → `/login` if cookie missing.
2. **Layer 2 (Server Page / Action / API):** Always verify session signature & DB user via `requireUser()`!
*(Popular tools: **Auth.js**, **Better Auth**, **Clerk**, **Supabase Auth**.)*

### 4. Role-Based Access Control (RBAC) & IDOR
- Check user role (`student` vs `instructor` vs `admin`) on server before sensitive actions!
- **IDOR Prevention:** Changing `/api/notes/42` → `/api/notes/43` shouldn't let you delete someone else's note — always verify `note.ownerId === user.id || user.role === "admin"`.

---

## Part B: Database Integration

### 1. ORM Basics (Prisma / Drizzle / Mongoose)
- **EN:** Write JS objects instead of raw SQL strings; parameterized queries block **SQL Injection**!
- **Hinglish:** ORM = **translator** (JS code → safe SQL!).

### 2. Prisma Singleton (Prevents "Too Many Connections" in Dev!)
```js
// lib/prisma.js
import { PrismaClient } from "@prisma/client";
const g = globalThis;
export const prisma = g.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") g.prisma = prisma;
```
*(Production serverless: use a **connection pooler** like PgBouncer / Neon pooled URL!)*

### 3. CRUD Operations

| CRUD | Prisma Example |
| :--- | :--- |
| **Create** | `await prisma.student.create({ data: { name, email } })` |
| **Read** | `await prisma.student.findMany({ select: { id: true, name: true } })` |
| **Update** | `await prisma.student.update({ where: { id }, data: { name } })` |
| **Delete** | `await prisma.student.delete({ where: { id } })` |

*(Always validate input with **Zod** before writing to DB; catch duplicate unique error code `P2002`!)*

### 4. Environment Variables (`.env.local` — CRITICAL RULE!)

```env
DATABASE_URL="postgresql://..."    # PRIVATE (Server ONLY!)
AUTH_SECRET="random-long-secret"   # PRIVATE (Server ONLY!)
NEXT_PUBLIC_APP_NAME="INT257 Hub"  # PUBLIC (Sent to Browser!)
```
- **Priority:** `.env.development.local` > `.env.local` > `.env.development` > `.env`.
- **NEVER commit `.env.local`** to Git! **NEVER put `NEXT_PUBLIC_`** on a secret!

---

## Common Traps (1 Glance)

| Mistake | Fix |
| :--- | :--- |
| Checking auth only in `proxy.js` | Re-verify in every Page, Action & Route Handler |
| Returning `passwordHash` in API | Always use `select` to pick safe fields |
| `new PrismaClient()` without singleton | Cache on `globalThis` in dev |
| Adding `NEXT_PUBLIC_` to DB URL/keys | Leaks secret straight into browser JS! |

## Quick Viva Check

| Question | Short Answer |
| :--- | :--- |
| AuthN vs AuthZ? | Identity ("who?") vs permissions ("allowed?"). |
| Why `httpOnly` cookie over `localStorage`? | JS cannot read `httpOnly` cookies, preventing XSS token theft. |
| How does an ORM stop SQL Injection? | Uses parameterized queries instead of string concatenation. |
| `.env` vs `.env.local`? | `.env` = shared defaults; `.env.local` = git-ignored machine secrets. |
