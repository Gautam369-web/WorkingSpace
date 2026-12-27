# Unit IV: Form Handling & Validation (Login / Signup Forms Banana!)

> **Is Unit me kya seekhoge?**
> 1. React me **Forms** kaise banate hain — Controlled vs Uncontrolled (Chapter 7)
> 2. Galat input (jaise bina `@` wala email) ko **Zod** se kaise pakadte hain (Chapter 8)
> **Practicals:** Practical 9 & Practical 10
> **Course Outcome (CO4):** Demonstrate form handling in React using client-side validation.

---

# Chapter 7: Form Handling

---

## 7.1 Controlled vs Uncontrolled Components (2 Tareeke Form Padhne Ke)

**Real-Life Example:**
- **Controlled Component:** Jaise **ATM machine** — har button dabate hi screen turant jaanti hai aapne kya type kiya! Value **`useState`** ke andar rehti hai.
- **Uncontrolled Component:** Jaise **paper par likh ke box me daal dena** — React ko beech me nahi pata aap kya likh rahe ho; jab Submit dabate ho tab **`useRef`** se ek baar padh lete ho!

```jsx
// 1. Controlled Input (90% time yahi use hota hai!)
function ControlledDemo() {
  const [name, setName] = useState("");
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <p>Aap likh rahe ho: {name}</p> {/* Live dikhta hai! */}
    </div>
  );
}

// 2. Uncontrolled Input (Simple cases & File inputs ke liye!)
function UncontrolledDemo() {
  const inputRef = useRef(null);

  function showValue(e) {
    e.preventDefault();
    alert("Aapne likha: " + inputRef.current.value);
  }

  return (
    <form onSubmit={showValue}>
      <input ref={inputRef} defaultValue="" />
      <button type="submit">Show</button>
    </form>
  );
}
```
> **Note:** `<input type="file" />` browser security ki wajah se **hamesha Uncontrolled** hota hai! Aur Controlled input me initial state `""` rakho (`undefined` nahi!).

---

## 7.2 Multiple Fields Ke Liye 1 Hi State Object

10 fields (`name`, `email`, `city`...) ke liye 10 `useState` mat banao! Sirf **1 object** rakho:

```jsx
function SignupForm() {
  const [form, setForm] = useState({ name: "", email: "", agree: false });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      // Checkbox me `checked` hota hai, baaki inputs me `value`!
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  return (
    <form>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      <label>
        <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} />
        I agree
      </label>
    </form>
  );
}
```
**Ye `[name]` kya hai?**
Agar user ne `email` wale box me type kiya, toh `[name]` apne aap `"email"` ban jata hai — sirf 1 function saare inputs sambhal leta hai!

---

## 7.3 Form Submit Karne Ke 5 Safe Steps

1. **`e.preventDefault()`** → Browser reload roko!
2. **Validate karo** → Koi field galat ho toh submit rok ke lal error message dikhao.
3. **Button disable karo (`isSubmitting = true`)** → Taaki user 2 baar click karke duplicate order na bhej de!
4. **Data bhejo (`try/catch`)** → Success message dikhao aur form khali (`reset`) kar do.
5. **Button wapas enable karo (`finally { setIsSubmitting(false) }`).**

---

## 7.4 Reusable Form Component (`<FormField />`)

Har box ke liye `<label>`, `<input>`, aur error `<p>` baar-baar copy-paste mat karo — ek clean box bana lo:

```jsx
function FormField({ id, label, error, ...rest }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-err` : undefined}
        {...rest}
      />
      {error && <p id={`${id}-err`} role="alert" style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
```

---

## 7.5 Conditional Form & Form Accessibility

- **Conditional Form (Choice ke hisaab se field):**
  ```jsx
  {form.role === "student" && <input name="rollNo" placeholder="Roll Number" />}
  ```
- **Form Accessibility (Sabke liye aasaan):**
  1. `<label htmlFor="email">` ko `<input id="email">` se jodo (label par click karne se cursor box me chala jayega!).
  2. Sirf `placeholder` ke bharose mat raho — typing shuru hote hi placeholder gayab ho jata hai!
  3. Error par **`role="alert"`** aur **`aria-invalid="true"`** lagao taaki screen-reader error bol ke sunaye.

---

# Chapter 8: Validation (Galat Form Rokna!)

---

## 8.1 Client-Side Validation & Common Patterns

Submit karne se pehle browser me check karna ki data sahi hai ya nahi:
- **Khali toh nahi?** (`name.trim() !== ""`)
- **Email sahi hai?** (`@` aur `.` hona chahiye)
- **Password strong hai?** (kam se kam 8 letters)
- **Confirm Password match karta hai?** (`password === confirmPassword`)

**Kab check karein?**
- **On Submit:** Submit button dabane par.
- **On Blur:** Field se bahar click karne par.
- **On Change:** Type karte-karte error hatane/dikhane ke liye.

> **Important Security Baat:** Browser validation sirf **user ko fast help** dene ke liye hai — asli security check hamesha backend server par bhi hona chahiye!

---

## 8.2 Schema-Based Validation & Zod (Rules Ki Clean List!)

**Real-Life Example:**
20 fields ke liye 20 lambe `if / else if / else if` likhne se code gandagi ban jata hai!
**Zod** ek ready-made checker hai — aap ek saaf **Rules Card (Schema)** likh dete ho, aur Zod poora form 1 line me check karke exact errors wapas de deta hai!

```bash
npm install zod
```

**Simple Working Form with Zod (Har Line Samjho!):**
```jsx
import { useState } from "react";
import { z } from "zod";

// Step 1: Rules Card (Schema) banao
const LoginSchema = z.object({
  email: z.string().trim().email("Sahi email daalo!"),
  age: z.coerce.number().min(16, "Age kam se kam 16 honi chahiye"),
  password: z.string().min(6, "Password kam se kam 6 letters ka ho"),
});

function SimpleForm() {
  const [form, setForm] = useState({ email: "", age: "18", password: "" });
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault(); // Page reload mat karo!

    // Step 2: safeParse() se check karo (crash nahi hota!)
    const result = LoginSchema.safeParse(form);

    if (!result.success) {
      // Galat fields ke error messages nikaalo: { email: ["Sahi email daalo!"] }
      setErrors(result.error.flatten().fieldErrors);
      return;
    }

    setErrors({});
    alert("Success! Valid Data: " + result.data.email);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <input
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        placeholder="Email"
      />
      {errors.email && <p style={{ color: "red" }}>{errors.email[0]}</p>}

      <input
        type="number"
        value={form.age}
        onChange={(e) => setForm({ ...form, age: e.target.value })}
      />
      {errors.age && <p style={{ color: "red" }}>{errors.age[0]}</p>}

      <input
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        placeholder="Password"
      />
      {errors.password && <p style={{ color: "red" }}>{errors.password[0]}</p>}

      <button type="submit">Submit</button>
    </form>
  );
}
```

**Do Zaroori Shortcuts:**
1. **`z.coerce.number()`** → HTML input hamesha text (`"18"`) deta hai; ye use number (`18`) me badal ke check karta hai!
2. **Passwords Match Check (`.refine()`):**
   ```js
   .refine((d) => d.password === d.confirmPassword, {
     message: "Passwords match nahi hue!",
     path: ["confirmPassword"],
   })
   ```
3. **`noValidate`** → Browser ke default ugly popup hata ke apne clean red messages dikhane ke liye!

---

## Self-Test (Check Karo Kitna Samajh Aaya!)

1. **Q1:** Agar `<input value={name} />` likho bina `onChange` ke toh kya hoga?
2. **Q2:** Zod me `.parse()` ki jagah `.safeParse()` kyun use karte hain?
3. **Q3:** `<input type="number" />` ke liye `z.number()` kyun fail ho jata hai?

<details>
<summary>Click karke Answer Dekho</summary>

1. Input **lock (read-only)** ho jayega — aap kuch type nahi kar paoge!
2. `.parse()` error aane par crash (exception throw) karta hai; `.safeParse()` safely `{ success: false, error }` deta hai!
3. Kyunki HTML input ki value hamesha string (jaise `"20"`) hoti hai — **`z.coerce.number()`** lagao!

</details>

---

## Exam / Viva Quick Answers

1. **Controlled vs Uncontrolled Component?** — Controlled input is driven by React state (`value` + `onChange`); Uncontrolled keeps value inside DOM and reads via `useRef`.
2. **Why link `<label htmlFor>` with `<input id>`?** — Enables clicking the label to focus the input and helps screen readers announce the field properly.
3. **Why use Zod?** — Declaratively defines validation rules in one reusable schema and returns clean field-level errors (`flatten().fieldErrors`).
4. **Is client-side validation enough for security?** — No, users can bypass browser checks; always re-validate on the backend server.
