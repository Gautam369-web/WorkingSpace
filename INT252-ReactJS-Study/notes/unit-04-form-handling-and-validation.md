# Unit IV: Form Handling & Validation (Visual Notes)

> **CO4** • **Practicals:** P9 & P10

```mermaid
flowchart LR
  IN["User Types"] --> ST["React State"]
  ST --> Z["Zod safeParse()"]
  Z -- "Valid" --> OK["Submit + Reset"]
  Z -- "Invalid" --> ERR["Show Red Error"]
```

---

## Part A: Form Handling

### 1. Controlled vs Uncontrolled Inputs

| Feature | Controlled (`useState`) | Uncontrolled (`useRef`) |
| :--- | :--- | :--- |
| **Where value lives** | React state | Browser DOM |
| **Props** | `value={val}` + `onChange` | `defaultValue` + `ref={myRef}` |
| **Live validation** | Easy (every key!) | Hard (only on submit) |
| **Use for** | 90% of React forms | Simple input & `<input type="file" />` |

```jsx
// Controlled (Remote-control car):
<input value={name} onChange={(e) => setName(e.target.value)} />
// Uncontrolled (Read once on submit):
<input ref={nameRef} defaultValue="" /> // nameRef.current.value
```

### 2. Multi-Field Form Pattern (1 State Object!)
- **EN:** Store all inputs in one object; update dynamically using `[e.target.name]`.
- **Hinglish:** 10 fields ke liye 10 `useState` mat banao — 1 object, 1 handler!
```jsx
const [form, setForm] = useState({ name: "", email: "", agree: false });
function onChange(e) {
  const { name, value, type, checked } = e.target;
  setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
}
```

### 3. Submission Workflow (5 Safe Steps)
`e.preventDefault()` → Validate → Disable button (`isSubmitting`) → Send (`try/catch/finally`) → Reset form.

### 4. Reusable Field • Conditional UI • Accessibility
- **Reusable:** Wrap `<label>`, `<input>`, and error `<p>` inside one `<Field id label error />`.
- **Conditional:** `{form.role === "student" && <input name="rollNo" />}` (show only when needed!).
- **Accessibility:** Pair `<label htmlFor="email">` with `<input id="email">`, add `aria-invalid`, `aria-describedby`, `role="alert"`. Never use placeholder alone!

---

## Part B: Validation & Zod

### 1. Client-Side Validation & Timing
- **EN:** Check inputs in browser *before* API call (fast UX). Always re-validate on backend for security!
- **Hinglish:** Browser check = user help; real security = server check!
- **Common Patterns:** Required (`trim()`), Email (`@`), Min length (8+), Numeric range, Password match.
- **When to run:** `onSubmit` (safest) • `onBlur` (leaving field) • `onChange` (live clear error).

### 2. Schema Validation with **Zod** (`npm install zod`)
- **EN:** One declarative rules blueprint replaces messy `if / else` chains.
- **Hinglish:** 20 `if/else` ke bajay 1 clean **Rules Card (Schema)** banao!

```jsx
import { z } from "zod";

const Schema = z
  .object({
    email: z.string().trim().email("Enter valid email"),
    age: z.coerce.number().min(16, "Min age 16"), // string "18" -> number 18!
    password: z.string().min(6, "Min 6 chars"),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });

const res = Schema.safeParse(form); // NEVER crashes!
if (!res.success) setErrors(res.error.flatten().fieldErrors);
```
*(Add `noValidate` on `<form>` to hide ugly default browser popups and show your Zod errors!)*

---

## Common Traps (1 Glance)

| Mistake | Fix |
| :--- | :--- |
| `value={name}` without `onChange` | Input locks read-only; add `onChange` |
| `value={undefined}` | Always initialize `""` |
| `Schema.parse(form)` (crashes!) | Use `Schema.safeParse(form)` |
| `z.number()` for `<input type="number">` | Use `z.coerce.number()` |
| Missing `e.preventDefault()` | Reloads page & wipes state |

## Quick Viva Check

| Question | Short Answer |
| :--- | :--- |
| Controlled vs Uncontrolled? | Controlled uses React state (`value`/`onChange`); Uncontrolled uses DOM + `useRef`. |
| Why `<input type="file">` uncontrolled? | Browser security makes file input value read-only from JS. |
| `parse()` vs `safeParse()`? | `parse()` throws error; `safeParse()` returns `{ success, data/error }`. |
| Why `htmlFor` + `id`? | Links label to input for clicking & screen readers. |
