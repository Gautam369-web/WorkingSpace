# Unit III: API Development & Forms and Server Actions

> **Course Outcome (CO3):** Apply full-stack features using APIs and Server Actions in Next.js.
> **Syllabus Coverage:**
> - **Chapter 5 — API Development:** Route Handlers, REST APIs, HTTP Methods, Dynamic Route Handlers, Request and Response Handling
> - **Chapter 6 — Forms and Server Actions:** Server Actions, Form Handling, Form Validation, File Upload, Data Mutations, Optimistic UI Updates
> - **Practicals Covered:** Practical 5 & Practical 6

---

# Chapter 5: API Development (Route Handlers)

## 5.1 What Are Route Handlers? (`route.js`)

### Simple English
**Route Handlers** allow you to create custom backend API endpoints directly inside the `app/` directory using Web standard `Request` and `Response` objects (along with Next.js helpers `NextRequest` and `NextResponse`). You don't need a separate Node/Express server!

### Hinglish Intuition
Pehle full-stack React app banane ke liye 2 alag projects banane padte the:
- Ek `frontend/` folder (React)
- Ek `backend/` folder (Express.js)
Next.js me aap `app/api/students/route.js` file banate ho aur aapki backend API usi project ke andar ready ho jaati hai!

### Folder & File Rules
1. API file ka naam hamesha **`route.js`** (ya `.ts`) hona chahiye.
2. Generally sab APIs ko `app/api/...` folder me rakhte hain (e.g., `app/api/users/route.js` → `/api/users`).
3. **Conflict Rule:** Ek hi folder me `page.js` aur `route.js` saath me **nahi** ho sakte!

---

## 5.2 REST APIs & HTTP Methods

### What is a REST API?
**REST (Representational State Transfer)** is an architectural style where URLs represent **resources** (like `/api/books`, `/api/students/5`) and **HTTP Methods** specify the action to perform on those resources using JSON.

### HTTP Methods & CRUD Mapping

| HTTP Method | Operation | Meaning (Hinglish) | Typical Status Code |
| :--- | :--- | :--- | :--- |
| **`GET`** | Read | Data fetch karna (single item ya list) | `200 OK` |
| **`POST`** | Create | Naya record database me add karna | `201 Created` |
| **`PUT`** | Replace | Poora existing record naye data se replace karna | `200 OK` |
| **`PATCH`** | Partial Update | Sirf specific fields update karna (e.g., sirf `email`) | `200 OK` |
| **`DELETE`** | Delete | Record delete karna | `200 OK` / `204 No Content` |

*(Next.js also supports `HEAD` and `OPTIONS` — useful for **CORS** [Cross-Origin Resource Sharing, yaani kisi doosri website se aapki API call karne ki permission] and returns `405 Method Not Allowed` for unexported methods.)*

### Complete CRUD Route Handler Example (`app/api/courses/route.js`)

```js
import { NextResponse } from "next/server";

// In-memory demo data (Real app me DB/Prisma use hota hai!)
let courses = [
  { id: 1, code: "INT257", title: "Modern Web Development" },
  { id: 2, code: "CSE310", title: "Java Programming" },
];

// GET /api/courses
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("q")?.toLowerCase();

  const filtered = search
    ? courses.filter((c) => c.title.toLowerCase().includes(search))
    : courses;

  return NextResponse.json({ count: filtered.length, data: filtered }, { status: 200 });
}

// POST /api/courses
export async function POST(request) {
  try {
    const body = await request.json();

    if (!body.code || !body.title) {
      return NextResponse.json(
        { error: "Both 'code' and 'title' are required." },
        { status: 400 }
      );
    }

    const newCourse = {
      id: Date.now(),
      code: body.code.trim(),
      title: body.title.trim(),
    };
    courses.push(newCourse);

    return NextResponse.json({ message: "Course created", data: newCourse }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
}
```

---

## 5.3 Dynamic Route Handlers (`/api/courses/[id]`)

Jab aapko kisi ek specific course ko read, update, ya delete karna ho, toh dynamic folder `[id]/route.js` banate hain:

```js
// app/api/courses/[id]/route.js
import { NextResponse } from "next/server";

// Next.js 15/16 Rule: params ek Promise hai!
export async function GET(request, { params }) {
  const { id } = await params;
  // Fetch course by id from DB...
  if (id === "999") {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }
  return NextResponse.json({ id, code: "INT257" }, { status: 200 });
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const updates = await request.json();
  return NextResponse.json({ updatedId: id, updates }, { status: 200 });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  return NextResponse.json({ deleted: true, id }, { status: 200 });
}
```

---

## 5.4 Request & Response Handling (Deep Reference)

### Reading Data from Incoming `request`
1. **JSON Body:** `const body = await request.json();`
2. **Form Data:** `const formData = await request.formData();`
3. **Query Parameters (`/api/items?page=2&limit=10`):**
   ```js
   const searchParams = request.nextUrl.searchParams; // (NextRequest)
   const page = searchParams.get("page") || "1";
   ```
4. **Headers:**
   ```js
   import { headers } from "next/headers";
   const headersList = await headers();
   const authHeader = headersList.get("authorization");
   ```
5. **Cookies:**
   ```js
   import { cookies } from "next/headers";
   const cookieStore = await cookies();
   const session = cookieStore.get("session")?.value;
   ```

### Sending Responses Properly
1. **JSON + Custom Status + Custom Headers:**
   ```js
   return NextResponse.json(
     { ok: true },
     {
       status: 200,
       headers: { "X-Custom-Header": "INT257-API" },
     }
   );
   ```
2. **Setting HTTP-Only Cookie in Response:**
   ```js
   const res = NextResponse.json({ loggedIn: true });
   res.cookies.set("session", "abc123", {
     httpOnly: true,
     secure: true,
     sameSite: "lax",
     path: "/",
   });
   return res;
   ```
3. **Essential HTTP Status Codes to Remember:**
   - `200` OK | `201` Created | `204` No Content
   - `400` Bad Request (validation error) | `401` Unauthorized (not logged in) | `403` Forbidden (no permission) | `404` Not Found | `409` Conflict (duplicate email)
   - `500` Internal Server Error

---

# Chapter 6: Forms and Server Actions

## 6.1 What Are Server Actions (`"use server"`)?

### Simple English
**Server Actions** (a specialized use of React Server Functions) are asynchronous functions that **execute securely on the server**. You can pass them directly to `<form action={...}>` or `<button formAction={...}>`, and Next.js automatically sends a `POST` request behind the scenes — eliminating manual `fetch("/api/...")` boilerplate!

### Hinglish Intuition
Pehle form submit karne ka lamba rasta tha:
`Form -> onSubmit -> e.preventDefault() -> fetch('/api/save') -> API Route -> DB -> setState`
Server Actions me seedha shortcut hai:
`Form action={saveStudent} -> Seedha Server Function -> DB -> UI Refresh!`
Aur best baat? Agar browser me JavaScript slow load ho raha ho tab bhi `<form action={...}>` **Progressive Enhancement** ki wajah se kaam karta hai!

### Two Ways to Define Server Actions
1. **Dedicated Actions File (Recommended — works in both Server & Client Components!):**
   ```js
   // app/actions/todoActions.js
   "use server";

   import { revalidatePath } from "next/cache";

   export async function createTodo(formData) {
     const title = formData.get("title")?.toString().trim();
     if (!title) return;
     // Save to DB...
     revalidatePath("/todos");
   }
   ```
2. **Inline Inside a Server Component:**
   ```jsx
   export default function TodoPage() {
     async function addTodo(formData) {
       "use server";
       const title = formData.get("title");
       // Save to DB...
     }
     return (
       <form action={addTodo}>
         <input name="title" required />
         <button type="submit">Add</button>
       </form>
     );
   }
   ```

> **Security Warning:** Server Actions create a hidden HTTP `POST` endpoint automatically! Always check authentication, authorization, and input validation inside EVERY Server Action!

---

## 6.2 Form Handling (`useActionState`, `useFormStatus`, `bind`)

### 1. Showing Errors & Pending States (`useActionState` — React 19 / Next 15–16)
*(Note: `useFormState` from `react-dom` was renamed to `useActionState` from `react`!)*

```js
// app/actions/studentActions.js
"use server";

export async function enrollStudent(prevState, formData) {
  const name = formData.get("name")?.toString().trim() || "";
  const email = formData.get("email")?.toString().trim() || "";

  if (name.length < 3) {
    return { ok: false, error: "Name kam se kam 3 letters ka hona chahiye!" };
  }
  if (!email.includes("@")) {
    return { ok: false, error: "Valid email address enter karein!" };
  }

  // Save to database...
  return { ok: true, error: null, message: `${name} successfully enrolled!` };
}
```

```jsx
// app/enroll/EnrollForm.js
"use client";
import { useActionState } from "react";
import { enrollStudent } from "../actions/studentActions";

const initialState = { ok: false, error: null, message: "" };

export default function EnrollForm() {
  const [state, formAction, isPending] = useActionState(enrollStudent, initialState);

  return (
    <form action={formAction}>
      <input name="name" placeholder="Student Name" required />
      <input name="email" type="email" placeholder="Email" required />
      <button type="submit" disabled={isPending}>
        {isPending ? "Enrolling..." : "Enroll Now"}
      </button>

      {state.error && <p style={{ color: "red" }}>{state.error}</p>}
      {state.ok && <p style={{ color: "green" }}>{state.message}</p>}
    </form>
  );
}
```

### 2. Submit Button Component (`useFormStatus`)
If you build a reusable `<SubmitButton />`, `useFormStatus()` automatically knows whether its parent `<form>` is currently submitting!
```jsx
"use client";
import { useFormStatus } from "react-dom";

export function SubmitButton({ label = "Save" }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Saving..." : label}
    </button>
  );
}
```

### 3. Passing Extra Arguments with `.bind()`
How do you pass a `postId` to a `deletePost` Server Action without putting it in an editable `<input>`?
```jsx
const deleteWithId = deletePost.bind(null, post.id);
return (
  <form action={deleteWithId}>
    <button type="submit">Delete</button>
  </form>
);
// Server Action signature: export async function deletePost(postId, formData) { ... }
```

---

## 6.3 Form Validation (Server-Side Validation with Zod)

Never trust HTML attributes like `required` or `minLength` alone — anyone can inspect/edit HTML in DevTools or send a direct `curl` POST request! Always validate on the server using **Zod**:

```js
"use server";
import { z } from "zod";

const CourseSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  credits: z.coerce.number().min(1).max(6),
});

export async function createCourseAction(prevState, formData) {
  const parsed = CourseSchema.safeParse({
    title: formData.get("title"),
    credits: formData.get("credits"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  // Safe validated data: parsed.data.title, parsed.data.credits
  return { ok: true, errors: {} };
}
```

---

## 6.4 File Upload in Next.js (Server Actions & Route Handlers)

When `<form>` has `<input type="file" name="resume" />`, Next.js automatically sets `multipart/form-data` and sends a Web `File` object inside `formData`!

### File Upload Security Checklist
1. Check if `file` exists and `file.size > 0`.
2. Enforce maximum file size (e.g., 2 MB).
3. Whitelist allowed **MIME types** *(file format label jaise `image/png`, `image/jpeg`, `application/pdf`)*.
4. Never trust `file.name` blindly (use `path.basename()` + UUID/timestamp to prevent **path traversal** — *matlab `../../` jaise file names daal ke server ke secret folders me file save karne ki hacking trick*).
5. **Production note:** Serverless platforms (like Vercel) have read-only filesystems — save files locally only in local dev/VPS, and use **AWS S3 / Cloudinary / Vercel Blob** in production!

```js
// app/actions/uploadAction.js
"use server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function uploadResume(prevState, formData) {
  const file = formData.get("resume");

  if (!file || typeof file === "string" || file.size === 0) {
    return { error: "Please choose a file first!" };
  }

  const allowedTypes = ["application/pdf", "image/png", "image/jpeg"];
  if (!allowedTypes.includes(file.type)) {
    return { error: "Only PDF, PNG, or JPG files are allowed!" };
  }

  if (file.size > 2 * 1024 * 1024) {
    return { error: "File size must be under 2MB!" };
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDir, { recursive: true });

  const safeFilename = `${Date.now()}-${path.basename(file.name)}`;
  await writeFile(path.join(uploadDir, safeFilename), buffer);

  return { success: true, url: `/uploads/${safeFilename}` };
}
```

---

## 6.5 Data Mutations & Cache Refresh

After inserting, updating, or deleting data in a Server Action, always refresh the cached UI:
1. **`revalidatePath("/todos")`** — tells Next.js to re-render `/todos` with fresh data.
2. **`revalidateTag("todos", "max")`** / **`updateTag("todos")`** — invalidates all cached queries tagged `"todos"`.
3. **`redirect("/todos")`** — navigates the user after mutation (Note: always call `redirect()` **outside** `try/catch` blocks, because `redirect()` works internally by throwing a special Next.js control error!).

---

## 6.6 Optimistic UI Updates (`useOptimistic`)

### Simple English
**Optimistic UI** immediately updates the screen when a user performs an action (like liking a post or sending a chat message), **assuming the server request will succeed**. If the server request fails, React automatically reverts to the real server state!

### Hinglish Intuition
WhatsApp par message send karte hi turant screen par dikh jata hai (ek chhote clock icon ke saath) — app 2 second wait nahi karti server ka reply aane ka! Isi instantaneous feel ko **Optimistic UI** kehte hain.

```jsx
"use client";
import { useOptimistic, useRef } from "react";
import { addMessageAction } from "./actions";

export default function ChatBox({ serverMessages }) {
  const formRef = useRef(null);

  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    serverMessages,
    (currentList, newText) => [
      ...currentList,
      { id: `temp-${Date.now()}`, text: newText, sending: true },
    ]
  );

  async function handleSend(formData) {
    const text = formData.get("message")?.toString().trim();
    if (!text) return;

    formRef.current?.reset();
    addOptimisticMessage(text);     // 1. Turant UI update!
    await addMessageAction(formData); // 2. Background me server save
  }

  return (
    <div>
      <ul>
        {optimisticMessages.map((msg) => (
          <li key={msg.id} style={{ opacity: msg.sending ? 0.6 : 1 }}>
            {msg.text} {msg.sending && <small>(Sending...)</small>}
          </li>
        ))}
      </ul>

      <form ref={formRef} action={handleSend}>
        <input name="message" placeholder="Type a message..." required />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
```

---

## Common Mistakes & Debugging Traps

1. **Calling `redirect()` inside `try { ... } catch (err)`:** Your `catch` block will accidentally swallow Next.js's redirect error and the redirect won't happen! Put `redirect()` after `try/catch` (or rethrow with `unstable_rethrow` / check error).
2. **Putting `"use server"` in a Client Component file:** Inline `"use server"` functions are only allowed in Server Components. Client Components must import Server Actions from a separate `"use server"` file!
3. **Forgetting `await params` in dynamic Route Handlers:** `export async function GET(req, { params }) { const { id } = await params; }`.
4. **Assuming Server Actions are private:** Remember anyone can hit a Server Action via a crafted `POST` request — always verify Auth & Validation inside!

---

## Self-Test Exercises (With Answer Key)

1. **Q1:** Which HTTP status code should a `POST` Route Handler return when it creates a new resource successfully, vs when user input is missing?
2. **Q2:** When should you choose a **Route Handler (`route.js`)** instead of a **Server Action (`"use server"`)**?
3. **Q3:** What does `useOptimistic` do if the Server Action throws an error or fails to update server data?
4. **Q4:** Why should `redirect()` NOT be placed inside a `try/catch` block?

<details>
<summary>Click to Reveal Answer Key</summary>

1. **`201 Created`** on successful creation; **`400 Bad Request`** on invalid/missing input.
2. Use **Route Handlers** for public REST APIs consumed by mobile apps, webhooks (Stripe/Razorpay), third-party clients, or explicit `GET` JSON endpoints. Use **Server Actions** for form submissions and UI data mutations inside your Next.js app.
3. Because `optimisticMessages` is derived from `serverMessages` during a transition, once the action completes/fails and re-renders without adding the item to `serverMessages`, React automatically reverts back to the true server state!
4. Next.js implements `redirect()` by throwing an internal `NEXT_REDIRECT` error. A `try/catch` block will catch that error and block the redirect!

</details>

---

## Exam / Viva Quick Question Bank

1. **Q: Differentiate between `PUT` and `PATCH` HTTP methods.**
   - **Ans:** `PUT` replaces the entire resource with the new payload, whereas `PATCH` applies partial modifications (updates only the fields sent in the request body).
2. **Q: What is Progressive Enhancement in Server Actions?**
   - **Ans:** Using `<form action={serverAction}>`, standard HTML form submission works even before client JavaScript finishes loading (or if JS is disabled), while enhancing smoothly when JS is ready.
3. **Q: Why is `useFormStatus` used in a child component instead of the component containing the `<form>`?**
   - **Ans:** `useFormStatus` reads the status of its **parent** `<form>`. If called in the same component that renders `<form>`, it cannot find a parent form above it and always returns `pending: false`.
4. **Q: What are the security risks in file upload and how do you prevent them?**
   - **Ans:** Risks include malicious executable uploads, oversized DoS files, and path traversal (`../`). Prevent by validating MIME type & magic bytes, enforcing max file size, sanitizing filenames (`path.basename` + UUID), and storing uploads outside executable code paths (like S3/Blob).
