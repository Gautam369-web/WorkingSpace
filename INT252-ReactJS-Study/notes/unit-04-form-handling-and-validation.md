# Unit IV: Form Handling & Client-Side Validation

> **Course Outcome (CO4):** Demonstrate form handling in React using client-side validation.
> **Syllabus Coverage:**
> - **Chapter 7 — Form Handling:** Controlled & Uncontrolled Components, Form State Management Patterns, Form Submission Workflows, Reusable Form Component Design, Conditional Rendering in Forms, Accessibility in Form Handling
> - **Chapter 8 — Validation:** Client-Side Validation Concepts, Common Validation Patterns, Schema-Based Validation Principles, Zod Validation, Integrating Schema Validation with Form Logic & Error Handling
> - **Practicals Covered:** Practical 9 & Practical 10

---

# Chapter 7: Form Handling in React

## 7.1 Controlled vs Uncontrolled Components

### Hinglish Analogy: Remote-Controlled Car vs Push Toy Car
- **Controlled Component:** Input box ki value **React ke `useState` ke control me** hoti hai! Har ek key type karne par `onChange` chalta hai aur `state` update hoti hai → **React is the Single Source of Truth!**
- **Uncontrolled Component:** Input box apni value **browser DOM ke andar** rakhta hai (normal HTML ki tarah), aur jab submit karte ho tab `useRef` se value nikaal lete ho (`inputRef.current.value`).

### Side-by-Side Comparison

| Feature | Controlled Component | Uncontrolled Component |
| :--- | :--- | :--- |
| **Value Storage** | React State (`useState`) | Browser DOM (`useRef`) |
| **Key Props** | `value={name}` + `onChange={...}` | `defaultValue="Riya"` + `ref={nameRef}` |
| **Live Validation / Character Count** | Easy! (Every keystroke triggers state) | Hard |
| **Best Use Case** | 90% React forms, live error messages, conditional fields | Simple search box, `<input type="file" />` (files are always uncontrolled!) |

```jsx
// 1. Controlled Component Example
function ControlledInput() {
  const [name, setName] = useState("");
  return (
    <input
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Controlled name"
    />
  );
}

// 2. Uncontrolled Component Example
function UncontrolledInput() {
  const nameRef = useRef(null);
  function handleSubmit(e) {
    e.preventDefault();
    alert("Entered: " + nameRef.current.value);
  }
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" defaultValue="" ref={nameRef} />
      <button type="submit">Submit</button>
    </form>
  );
}
```
> **Warning:** Kabhi `value={undefined}` mat pass karo, warna React warning dega *"switching from uncontrolled to controlled"*! Initial state hamesha `""` (empty string) rakho.

---

## 7.2 Form State Management Patterns

Jab form me 5–10 fields hon (`name`, `email`, `role`, `agreeTerms`), toh 10 alag `useState` banane ke bajay **ek single object state** + **computed property name `[e.target.name]: value`** *(yaani object key dynamically variable se set karna)* use karo!

```jsx
const initialForm = { name: "", email: "", role: "student", agree: false };

export default function RegistrationForm() {
  const [form, setForm] = useState(initialForm);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value, // Checkbox ke liye `checked`, baaki ke liye `value`!
    }));
  }

  return (
    <form>
      <input name="name" value={form.name} onChange={handleChange} />
      <input name="email" value={form.email} onChange={handleChange} />
      <select name="role" value={form.role} onChange={handleChange}>
        <option value="student">Student</option>
        <option value="mentor">Mentor</option>
      </select>
      <label>
        <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} />
        I agree to terms
      </label>
    </form>
  );
}
```

---

## 7.3 Form Submission Workflows

Ek professional form submission flow me 5 steps hote hain:
1. **`e.preventDefault()`:** Page reload roko!
2. **Validate Data:** Errors milne par submit roko aur field errors dikhao.
3. **Set `isSubmitting = true`:** Submit button disable karo taaki user double-click karke 2 duplicate orders na bhej de!
4. **Send Request / Process (`try/catch/finally`):** Error aaye toh clean banner dikhao; success par form reset karo (`setForm(initialForm)`) aur success message dikhao.
5. **Cleanup (`finally`):** `setIsSubmitting(false)`.

---

## 7.4 Reusable Form Component Design

Har field ke liye `<label>`, `<input>`, aur `<p className="error">` repeat karne ke bajay ek clean `<FormField />` component banao:

```jsx
export function FormField({ id, label, error, ...inputProps }) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-lg border px-3 py-2 text-sm ${
          error ? "border-red-500 bg-red-50" : "border-slate-300"
        }`}
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
```

---

## 7.5 Conditional Rendering in Form Interfaces

Forms aksar user choice ke hisaab se badalte hain:
- **Dynamic Reveal:** Agar user role `"student"` select kare toh `Roll Number` field dikhao; agar `"working"` select kare toh `Company Name` field dikhao!
  ```jsx
  {form.role === "student" && (
    <FormField id="rollNo" name="rollNo" label="Roll Number" value={form.rollNo} onChange={handleChange} />
  )}
  ```
- **Multi-Step Forms (Wizard):** `const [step, setStep] = useState(1);` — Step 1 me Personal Info, Step 2 me Address, Step 3 me Review!

---

## 7.6 Accessibility Considerations in Form Handling

1. **Always Connect `<label htmlFor="email">` with `<input id="email">`:** Isse label par click karne par bhi input focus hota hai aur screen readers field ka naam bolte hain.
2. **Never Rely on Placeholder Alone:** User type shuru karte hi placeholder gayab ho jata hai — visible `<label>` zaroori hai!
3. **`aria-invalid` & `aria-describedby`:** Error aane par screen reader automatically error text padh kar user ko batata hai (`role="alert"`).
4. **Keyboard Usability:** User bina mouse ke `Tab` se fields move kar sake aur `Enter` dabakar form submit kar sake (`<button type="submit">`).

---

# Chapter 8: Validation (Client-Side & Zod Schema Validation)

## 8.1 Client-Side Validation Concepts

### Simple English
**Client-side validation** checks user inputs in the browser *before* sending them to a server. It saves time, reduces unnecessary API requests, and gives instant feedback (e.g., *"Password must be at least 8 characters"*).

### Hinglish Security Note
Client-side validation **UX (User Experience)** ke liye hoti hai — **security ke liye nahi!** Koi bhi smart user DevTools ya `curl` se browser validation bypass kar sakta hai, isliye real projects me backend server bhi dobara validate karta hai!

---

## 8.2 Common Validation Patterns & Timing

Kab validate karna chahiye?
1. **On Submit:** Jab user "Submit" dabaye tab sab fields check karo (sabse kam annoying).
2. **On Blur (`onBlur`):** Jab user ek field bhar ke agle field par jaye (`touched` state tracks which field user visited!).
3. **On Change (`onChange`):** Real-time feedback (e.g., password strength meter ya clear error as soon as user fixes a typo!).

### Common Regex / Logic Patterns
- Required check: `value.trim().length > 0`
- Email format: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Numeric range: `age >= 16 && age <= 100`
- Confirm password match: `password === confirmPassword`

---

## 8.3 Schema-Based Validation Principles

Manual `if (!email.includes("@")) ... else if ...` likhne se 10 fields me 100 lines ka messy spaghetti code ban jata hai!
**Schema-Based Validation** me aap ek clean **Rules Blueprint (Schema)** banate ho (data ke shape aur rules ko UI code se alag rakh kar), aur ek library automatically poora form check karke structured error messages de deti hai!

---

## 8.4 Form Validation Using Zod

**Zod** modern React & TypeScript/JS ecosystem ki #1 schema validation library hai!

### Installing Zod
```bash
npm install zod
```

### Common Zod Validators Cheat Sheet
```js
import { z } from "zod";

const SignupSchema = z
  .object({
    name: z.string().trim().min(3, "Name kam se kam 3 letters ka ho"),
    email: z.string().trim().email("Valid email address enter karein"),
    age: z.coerce
      .number({ invalid_type_error: "Age number me daalein" })
      .min(16, "Minimum age 16 honi chahiye")
      .max(99, "Maximum age 99"),
    password: z.string().min(8, "Password kam se kam 8 characters ka ho"),
    confirmPassword: z.string(),
    terms: z.literal(true, { errorMap: () => ({ message: "Terms accept karna zaroori hai" }) }),
  })
  // Cross-field validation using .refine()!
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords match nahi kar rahe!",
    path: ["confirmPassword"], // Error kis field par dikhana hai!
  });
```
*(Tip: `z.coerce.number()` HTML `<input type="number" />` se aane wali string `"21"` ko automatically number `21` me convert kar deta hai!)*

---

## 8.5 Integrating Zod Validation with Form Logic & Error Handling

### Complete Working Form Example with `safeParse()`

```jsx
import { useState } from "react";
import { z } from "zod";

const CourseEnrollSchema = z.object({
  fullName: z.string().trim().min(3, "Name must be at least 3 characters"),
  email: z.string().trim().email("Please enter a valid email"),
  credits: z.coerce.number().min(1, "Min 1 credit").max(6, "Max 6 credits"),
});

export default function EnrollForm() {
  const [form, setForm] = useState({ fullName: "", email: "", credits: "3" });
  const [errors, setErrors] = useState({});
  const [submittedMsg, setSubmittedMsg] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear that field's error as user types!
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmittedMsg("");

    // safeParse() throws NO exception — returns { success, data } or { success: false, error }!
    const result = CourseEnrollSchema.safeParse(form);

    if (!result.success) {
      // flatten().fieldErrors gives: { email: ["Please enter a valid email"], ... }
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setSubmittedMsg(`Enrolled ${result.data.fullName} (${result.data.credits} credits)!`);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="fullName">Full Name</label>
        <input id="fullName" name="fullName" value={form.fullName} onChange={handleChange} />
        {errors.fullName && <p className="text-red-600">{errors.fullName[0]}</p>}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
        {errors.email && <p className="text-red-600">{errors.email[0]}</p>}
      </div>

      <div>
        <label htmlFor="credits">Credits (1-6)</label>
        <input id="credits" name="credits" type="number" value={form.credits} onChange={handleChange} />
        {errors.credits && <p className="text-red-600">{errors.credits[0]}</p>}
      </div>

      <button type="submit">Enroll</button>
      {submittedMsg && <p className="text-green-700">{submittedMsg}</p>}
    </form>
  );
}
```
*(Note: `noValidate` attribute browser ke default ugly popup tooltips band karta hai taaki aapke clean Zod errors dikhein! Production me large 20-field forms ke liye **React Hook Form + `@hookform/resolvers/zod`** bhi use kiya jata hai.)*

---

## Common Mistakes & Debugging Traps

1. **Passing `undefined` to a controlled input (`value={form.name}` when `form` is `{}`):** Triggers the controlled/uncontrolled warning. Always initialize every field (`name: ""`).
2. **Using `zod.parse()` without `try/catch` instead of `safeParse()`:** `.parse()` throws an exception and crashes the form handler if validation fails! Always use `.safeParse()` for forms.
3. **Forgetting `z.coerce.number()` for `<input type="number">`:** HTML inputs ALWAYS return strings (`e.target.value === "25"`), so `z.number()` fails unless coerced!
4. **Missing `e.preventDefault()` in `onSubmit`:** Reloads the whole browser page and wipes out all React state.

---

## Self-Test Exercises (With Answer Key)

1. **Q1:** Why do `<input type="file" />` inputs always have to be Uncontrolled in React?
2. **Q2:** How does `[e.target.name]: e.target.value` help when managing multi-field forms?
3. **Q3:** In Zod, how do you validate that `password` and `confirmPassword` match?
4. **Q4:** What is the difference between `schema.parse(data)` and `schema.safeParse(data)`?

<details>
<summary>Click to Reveal Answer Key</summary>

1. For browser security reasons, JavaScript cannot programmatically set the file path `value` of a file input — it is read-only from script, so you read selected files via `e.target.files` or a `ref`.
2. Using computed property names lets **one single `handleChange` function** dynamically update whichever input triggered the event (matching its `name` attribute), avoiding 10 separate handler functions!
3. Use `.refine((data) => data.password === data.confirmPassword, { message: "...", path: ["confirmPassword"] })` on the `z.object(...)` schema.
4. `parse()` throws a `ZodError` exception on invalid input (needs `try/catch`), whereas `safeParse()` returns `{ success: true, data }` or `{ success: false, error }` cleanly without throwing.

</details>

---

## Exam / Viva Quick Question Bank

1. **Q: Differentiate between Controlled and Uncontrolled components in React.**
   - **Ans:** Controlled components bind input value to React state (`value` + `onChange`), giving React full real-time control for live validation and formatting. Uncontrolled components let the DOM hold the value internally and read it on demand via `useRef`.
2. **Q: Why is `htmlFor` + `id` important for form accessibility?**
   - **Ans:** It programmatically links the `<label>` to its `<input>`, enabling screen readers to announce the label when focused and allowing mouse/touch users to focus the input by clicking the label text.
3. **Q: Why use schema-based validation (Zod) instead of manual `if/else` validation?**
   - **Ans:** Schemas centralize validation rules declaratively in one reusable place, eliminate repetitive `if/else` logic, provide structured field-level error objects (`flatten().fieldErrors`), and can even be shared between frontend and backend!
4. **Q: What does `aria-invalid` and `aria-describedby` do on form inputs?**
   - **Ans:** `aria-invalid="true"` informs assistive technologies that the field has an error, and `aria-describedby` points to the error message element's `id` so screen readers read the error aloud automatically.
