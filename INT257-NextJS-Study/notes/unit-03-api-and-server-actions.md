# Unit III: API Development & Forms and Server Actions

> **Course Outcome (CO3)**: Apply full-stack features using APIs and Server Actions in Next.js.
> **Linked Practicals**: Practical 5 & Practical 6

---

## Part 1: API Development (Backend Endpoints inside Next.js!)

### 1. Route Handlers (`route.js`)
**Simple English:**
Route Handlers let you create custom **REST API endpoints** directly inside the `app/` directory using Web standard `Request` and `Response` APIs. You don't need a separate Express.js server!

**Hinglish:**
Pehle React ke saath alag `Node + Express` backend folder banana padta tha. Next.js me aap `app/api/hello/route.js` banate ho aur aapki backend API ready!
**Rule:** Ek hi folder me `page.js` aur `route.js` saath me nahi ho sakte (warna URL conflict hoga: HTML page bhejein ya JSON?). Isliye APIs ko `app/api/...` folder me rakhte hain.

---

### 2. REST APIs & HTTP Methods

`route.js` me aap HTTP methods ke naam ke `async` functions export karte ho:

| HTTP Method | Kaam (CRUD) | Example Endpoint |
| :--- | :--- | :--- |
| `GET` | Data read/fetch karna | `GET /api/students` |
| `POST` | Naya data create karna | `POST /api/students` |
| `PUT` | Poora record replace/update karna | `PUT /api/students/1` |
| `PATCH` | Record ka sirf kuch field update karna | `PATCH /api/students/1` |
| `DELETE` | Record delete karna | `DELETE /api/students/1` |

```js
// app/api/students/route.js
import { NextResponse } from "next/server";

let students = [
  { id: 1, name: "Aarav", course: "INT257" },
  { id: 2, name: "Priya", course: "INT257" },
];

export async function GET() {
  return NextResponse.json({ students }, { status: 200 });
}

export async function POST(request) {
  const body = await request.json();

  if (!body.name) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  const newStudent = {
    id: Date.now(),
    name: body.name,
    course: body.course || "INT257",
  };
  students.push(newStudent);

  return NextResponse.json({ message: "Created", student: newStudent }, { status: 201 });
}
```

---

### 3. Dynamic Route Handlers (`/api/students/[id]`)

Jab aapko kisi ek specific item ko GET, PATCH, ya DELETE karna ho:

```js
// app/api/students/[id]/route.js
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  // Next.js 15/16 me params Promise hai -> await zaroori hai!
  const { id } = await params;

  return NextResponse.json({ requestedId: id });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  return NextResponse.json({ deleted: true, id }, { status: 200 });
}
```

---

### 4. Request and Response Handling

`request` object se aap kya-kya nikaal sakte ho:
1. **JSON Body**: `const data = await request.json();`
2. **Query Parameters** (`/api/search?q=nextjs`):
   ```js
   const { searchParams } = new URL(request.url);
   const query = searchParams.get("q");
   ```
3. **Headers**: `const auth = request.headers.get("authorization");`
4. **Cookies**:
   ```js
   import { cookies } from "next/headers";
   const cookieStore = await cookies();
   const token = cookieStore.get("session")?.value;
   ```
5. **Custom Status Codes**:
   - `200` OK, `201` Created, `400` Bad Request, `401` Unauthorized, `403` Forbidden, `404` Not Found, `500` Server Error.

---

## Part 2: Forms and Server Actions

### 1. Server Actions (`"use server"`)
**Simple English:**
Server Actions are **asynchronous functions that execute on the server**. You can call them directly from `<form action={...}>` or event handlers without manually creating an `/api/...` route!

**Hinglish:**
Socho pehle form submit karne ke liye:
`Form -> onSubmit -> fetch('/api/save') -> API Route -> DB`.
Server Actions me ye seedha ho gaya:
`Form action={saveData} -> Seedha Server Function -> DB!` No extra API boilerplate!

```jsx
// app/actions.js
"use server";

import { revalidatePath } from "next/cache";

export async function addNoteAction(formData) {
  const title = formData.get("title");
  // Save to database here...
  console.log("Saved on server:", title);

  revalidatePath("/notes"); // UI ko turant fresh data dikhao!
}
```

```jsx
// app/notes/page.js
import { addNoteAction } from "../actions";

export default function NotesPage() {
  return (
    <form action={addNoteAction}>
      <input type="text" name="title" placeholder="Enter note..." required />
      <button type="submit">Save Note</button>
    </form>
  );
}
```

---

### 2. Form Handling & Validation (`useActionState` + Zod)

Server par input validate karna zaroori hai kyunki client validation bypass ho sakti hai!

```js
// app/actions.js
"use server";

export async function registerStudent(prevState, formData) {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();

  if (!name || name.length < 3) {
    return { error: "Name kam se kam 3 letters ka hona chahiye!", success: false };
  }
  if (!email || !email.includes("@")) {
    return { error: "Valid email enter karein!", success: false };
  }

  // Save to DB...
  return { error: null, success: true, message: `${name} registered!` };
}
```

Client component me `useActionState` (React 19 / Next.js 15-16 hook) use karke error aur pending state dikhate hain:
```jsx
"use client";
import { useActionState } from "react";
import { registerStudent } from "./actions";

export default function RegisterForm() {
  const [state, formAction, isPending] = useActionState(registerStudent, {
    error: null,
    success: false,
  });

  return (
    <form action={formAction}>
      <input name="name" placeholder="Your Name" />
      <input name="email" placeholder="Email" />
      <button disabled={isPending}>
        {isPending ? "Submitting..." : "Register"}
      </button>
      {state.error && <p style={{ color: "red" }}>{state.error}</p>}
      {state.success && <p style={{ color: "green" }}>{state.message}</p>}
    </form>
  );
}
```

---

### 3. File Upload with Server Actions

`FormData` me browser se file seedha `File` object ke roop me server par aati hai!

```js
"use server";
import { writeFile } from "fs/promises";
import path from "path";

export async function uploadFileAction(formData) {
  const file = formData.get("avatar");
  if (!file || file.size === 0) {
    return { error: "Please select a file!" };
  }

  // Security: check file size & type!
  if (file.size > 2 * 1024 * 1024) {
    return { error: "Max 2MB allowed!" };
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const safeName = `${Date.now()}-${path.basename(file.name)}`;
  await writeFile(path.join(process.cwd(), "public/uploads", safeName), buffer);

  return { success: true, filename: safeName };
}
```
*(Production apps me files local disk ki jagah S3 / Cloudinary / Vercel Blob par upload karte hain.)*

---

### 4. Data Mutations & Optimistic UI Updates (`useOptimistic`)

**What is Optimistic UI?**
**Simple English:** Instead of waiting 1–2 seconds for the server response after clicking "Like" or "Send", the UI updates **immediately** assuming the server call will succeed (like WhatsApp ticks or Instagram heart). If the server fails, React automatically rolls it back!

**Hinglish:**
Jab aap Instagram par reel like karte ho, heart **turant red** ho jata hai — server ka reply aane ka wait nahi karta! Isi magic ko **Optimistic UI** kehte hain.

```jsx
"use client";
import { useOptimistic } from "react";
import { addTodoAction } from "./actions";

export default function TodoList({ todos }) {
  const [optimisticTodos, addOptimisticTodo] = useOptimistic(
    todos,
    (currentTodos, newTodoText) => [
      ...currentTodos,
      { id: "temp", text: newTodoText, sending: true },
    ]
  );

  async function handleForm(formData) {
    const text = formData.get("todo");
    addOptimisticTodo(text); // UI turant update!
    await addTodoAction(formData); // Server save background me
  }

  return (
    <div>
      <form action={handleForm}>
        <input name="todo" required />
        <button type="submit">Add</button>
      </form>
      <ul>
        {optimisticTodos.map((t, i) => (
          <li key={t.id || i}>
            {t.text} {t.sending && <small>(Saving...)</small>}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

---

## Hands-On Practice Tasks (Unit III)

1. Ek Route Handler `/api/health` banao jo `{ status: "ok", timestamp: ... }` return kare.
2. `/api/tasks` CRUD API banao (`GET` + `POST`) aur `curl` ya Thunder Client / Postman se test karo.
3. Ek Server Action form banao jo empty input par validation error dikhaye aur valid input par `revalidatePath` se list update kare!
