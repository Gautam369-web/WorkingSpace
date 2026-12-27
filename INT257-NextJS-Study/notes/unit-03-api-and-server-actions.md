# Unit III: APIs & Server Actions (Visual Notes)

> **CO3** • **Practicals:** P5 & P6

```mermaid
flowchart LR
  C["Client / Mobile App"] -- "GET / POST / DELETE" --> RH["app/api/.../route.js"]
  F["Next.js Form"] -- "action={fn}" --> SA["Server Action ('use server')"]
  RH --> DB["DB / Logic"]
  SA --> DB
```

---

## Part A: API Development (`route.js`)

### 1. REST Methods & Status Codes
- **EN:** Build JSON REST endpoints inside `app/api/.../route.js` — no separate Express server!
- **Hinglish:** Ek folder me `page.js` aur `route.js` saath **nahi** rakh sakte!

| Method | Action | Status Code |
| :--- | :--- | :--- |
| `GET` | Read list / item | `200 OK` |
| `POST` | Create new record | `201 Created` |
| `PUT` | Replace whole record | `200 OK` |
| `PATCH` | Update specific fields | `200 OK` |
| `DELETE` | Remove record | `200` / `204` |
*(Errors: `400` Bad Input • `401` Unauthorized • `403` Forbidden • `404` Not Found • `409` Conflict • `500` Server Error. `OPTIONS` handles CORS cross-site permission.)*

### 2. Static & Dynamic Route Handler
```js
// app/api/courses/[id]/route.js
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  const { id } = await params; // MUST await in Next 15/16!
  const q = new URL(req.url).searchParams.get("q");
  return NextResponse.json({ id, q }, { status: 200 });
}
```
- **Read from Request:** `await req.json()` • `await req.formData()` • `await headers()` • `await cookies()`.
- **Send Cookie:** `res.cookies.set("session", tok, { httpOnly: true, secure: true, sameSite: "lax" })`.

---

## Part B: Forms & Server Actions (`"use server"`)

### 1. Why Server Actions?
- **EN:** Async server functions passed straight to `<form action={fn}>` (hidden `POST` call + works even before JS loads!).
- **Hinglish:** Manual `fetch("/api/save")` chhodo — form seedha server function chalata hai!

```js
// app/actions.js
"use server";
import { revalidatePath } from "next/cache";

export async function addNote(prevState, formData) {
  const title = formData.get("title")?.toString().trim() || "";
  if (title.length < 3) return { error: "Min 3 letters!" };
  // Save to DB + verify auth!
  revalidatePath("/notes");
  return { error: null, ok: true };
}
```

### 2. Form Hooks & Patterns
- **`useActionState(action, init)`:** Returns `[state, formAction, isPending]` for errors & disabled button!
- **`useFormStatus()`:** Used inside child `<SubmitButton />` to read parent form's `pending` state.
- **`.bind(null, postId)`:** Safely attach extra ID arg without editable hidden `<input>`.
- **Server Validation (Zod):** NEVER trust HTML `required` alone — validate with `Schema.safeParse(...)` on server!

### 3. File Upload Security Checklist
1. Check `file && file.size > 0`.
2. Limit size (e.g., `<= 2MB`).
3. Whitelist MIME types (`image/png`, `image/jpeg`, `application/pdf`).
4. Sanitize filename (`${Date.now()}-${path.basename(file.name)}`) to block path traversal (`../../`).
5. **Prod:** Use **S3 / Cloudinary / Vercel Blob** (serverless disks are read-only!).

### 4. Mutations & Optimistic UI (`useOptimistic`)
- **EN:** Show new item **instantly** (like WhatsApp send / Instagram like) while server saves; React rolls back automatically on failure!
- **Hinglish:** Server reply ka wait mat karo — UI turant update, save background me!
```js
const [optList, addOpt] = useOptimistic(list, (cur, text) => [...cur, { id: "temp", text }]);
// Inside submit: addOpt(text); await saveAction(formData);
```
*(After mutation: call `revalidatePath()`, `revalidateTag(tag, "max")`, `updateTag()`, or `redirect()` **OUTSIDE** `try/catch`!)*

---

## Common Traps (1 Glance)

| Mistake | Fix |
| :--- | :--- |
| `redirect()` inside `try/catch` | `catch` swallows redirect! Call `redirect()` after `try/catch` |
| Inline `"use server"` in Client Component | Move to separate `"use server"` file and import |
| Forgetting Auth check inside Action | Anyone can POST to an Action — always check Auth + Zod! |
| `params.id` without `await` in Route Handler | `const { id } = await params;` |

## Quick Viva Check

| Question | Short Answer |
| :--- | :--- |
| `PUT` vs `PATCH`? | `PUT` replaces entire object; `PATCH` updates partial fields. |
| Route Handler vs Server Action? | Route Handler for external/REST/GET APIs; Action for internal forms/mutations. |
| Progressive enhancement? | `<form action={fn}>` works even before JS finishes loading. |
| Why `useFormStatus` in child? | It reads the status of its **parent** `<form>` element. |
