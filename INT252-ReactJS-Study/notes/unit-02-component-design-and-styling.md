# Unit II: Component Design & Styling in React

> **Course Outcome (CO2):** Build reusable React functional components using JSX and props.
> **Syllabus Coverage:**
> - **Chapter 3 — Component Design:** Functional Components, Props-Driven Reusability, Composition Patterns, Reusable Abstractions, Conditional Rendering, Lifting State Up, Component Responsibility Boundaries
> - **Chapter 4 — Styling in React:** Styling Approaches, Tailwind CSS Fundamentals, Utility-First Methodology, Responsive Breakpoints, Reusable UI Patterns, Accessibility (a11y) & Semantic HTML
> - **Practicals Covered:** Practical 3 & Practical 4

---

# Chapter 3: Component Design

## 3.1 Functional Components & Props-Driven Reusability

### Simple English
A **Functional Component** is a plain JavaScript function starting with a **Capital Letter** (e.g., `CourseCard`, NOT `courseCard`) that accepts a `props` object and returns JSX.
**Props (Properties)** are inputs passed from a parent component to a child component — just like function parameters!

### Golden Rule of Props: Read-Only (Immutable!)
Child component **kabhi bhi** apne `props` ko change (`props.title = "New"`) nahi kar sakta! Props sirf **top-to-bottom (Parent → Child)** flow karte hain (**Unidirectional Data Flow**).

```jsx
// Reusable Card with destructured props + default parameter!
function CourseCard({ code, title, credits = 3, isLab = false }) {
  return (
    <div className="rounded-lg border p-4">
      <span>{code}</span>
      <h3>{title}</h3>
      <p>Credits: {credits} {isLab ? "(Includes Lab)" : ""}</p>
    </div>
  );
}

// Reusing the same component with different data:
function App() {
  return (
    <>
      <CourseCard code="INT252" title="ReactJS Web Apps" isLab={true} />
      <CourseCard code="INT257" title="Next.js Development" credits={4} />
    </>
  );
}
```

---

## 3.2 Component Composition Patterns (`children` & Slots)

### Hinglish Analogy: Empty Photo Frame (`children`)
Socho aap ek `<Modal>` ya `<Card>` component bana rahe ho jiske andar kabhi Login Form aayega, kabhi Warning Text, aur kabhi Image! Har cheez ke liye 50 props banane ke bajay React aapko automatic **`children`** prop deta hai:

```jsx
// 1. Children Composition (Wrapper Frame)
function AlertBox({ type = "info", children }) {
  const styles = type === "danger" ? "border-red-400 bg-red-50" : "border-blue-400 bg-blue-50";
  return <div className={`rounded-lg border p-4 ${styles}`}>{children}</div>;
}

// Usage: Jo bhi opening/closing tag ke beech likhoge, wo `children` ban jata hai!
<AlertBox type="danger">
  <strong>Warning!</strong> Please save your work before closing.
</AlertBox>
```

### 2. Named Slots Pattern (Passing JSX as Props)
Jab wrapper me 2–3 alag areas hon (jaise `header` aur `footer`):
```jsx
function PageShell({ header, sidebar, children }) {
  return (
    <div>
      <header>{header}</header>
      <div className="flex">
        <aside>{sidebar}</aside>
        <main>{children}</main>
      </div>
    </div>
  );
}
```

### 3. Specialization Pattern
Ek generic component ko wrap karke specific variant banana (e.g., `<PrimaryButton>` wrapping `<Button variant="primary" />`) — ye Inheritance se better hai! *(React prefers **Composition over Inheritance**.)*

---

## 3.3 Conditional Rendering Strategies

UI ko condition ke hisaab se alag dikhane ke **4 clean tareeke**:

1. **Early Return (`if` statement):** Guard clauses ke liye best (e.g. Loading / Empty / Error state):
   ```jsx
   function UserProfile({ user }) {
     if (!user) return <p>Please log in first.</p>;
     return <h2>Welcome, {user.name}!</h2>;
   }
   ```
2. **Ternary Operator (`condition ? A : B`):** Jab 2 options me se ek dikhana ho:
   ```jsx
   <span>{isOnline ? "🟢 Online" : "🔴 Offline"}</span>
   ```
3. **Logical AND (`condition && <Component />`):** Jab condition true ho tabhi dikhana ho, warna kuch nahi:
   ```jsx
   {hasUnread && <span className="badge">New!</span>}
   ```
   > **Classic React Trap (`0 && ...`):** Agar `items.length` `0` hai aur aap `{items.length && <List />}` likhoge, toh screen par **`0`** print ho jayega! Hamesha boolean banao: `{items.length > 0 && <List />}`.
4. **Object / Lookup Map (Cleanest for 3+ statuses!):**
   ```jsx
   const statusBadges = {
     pending: <span className="text-amber-600">Pending</span>,
     approved: <span className="text-green-600">Approved</span>,
     rejected: <span className="text-red-600">Rejected</span>,
   };
   return statusBadges[status] || <span>Unknown</span>;
   ```

---

## 3.4 Lifting State Up in Component Hierarchies

### Simple English
When **two sibling components** need to share or stay in sync with the same data, move (`lift`) that state up to their **nearest common parent** component, and pass the value + setter function down via props!

### Hinglish Analogy: Shared TV Remote
Do bhai (`Sibling A` aur `Sibling B`) ek hi TV dekh rahe hain. Agar dono apna alag temperature/channel state rakhenge toh sync nahi hoga! Isliye state ko **Papa (`Parent`)** ke paas rakhte hain — Papa dono ko current channel (`prop`) aur change karne ka function (`onChange`) de dete hain.

```jsx
function TemperatureInput({ label, value, onChange }) {
  return (
    <label className="block">
      {label}: <input value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

// Nearest Common Parent holds the shared state!
export default function Converter() {
  const [celsius, setCelsius] = useState("");
  const fahrenheit = celsius === "" ? "" : ((Number(celsius) * 9) / 5 + 32).toFixed(1);

  return (
    <div>
      <TemperatureInput label="Celsius" value={celsius} onChange={setCelsius} />
      <p>Fahrenheit: {fahrenheit || "--"} °F</p>
    </div>
  );
}
```

---

## 3.5 Component Responsibility Boundaries

Ek clean component design ka **Single Responsibility Principle**:
- **Presentational (UI) Components:** Sirf props lekar sundar UI render karte hain (e.g., `<Button>`, `<CourseCard>`). Ye API calls ya business logic se free rehte hain -> highly reusable!
- **Container / Feature Components:** State manage karte hain, data fetch karte hain, aur Presentational components ko data pass karte hain (e.g., `<CourseDashboard>`).
- **Rule of Thumb:** Agar ek component 200+ lines ka ho raha hai aur UI + API + Validation sab ek hi file me hai, toh use chhote focused components aur custom hooks me tod do!

---

# Chapter 4: Styling in React

## 4.1 Styling Approaches in React (Comparison)

| Approach | How It Works | Pros | Cons |
| :--- | :--- | :--- | :--- |
| **Plain CSS (`App.css`)** | Normal CSS files imported in JSX | Zero learning curve | Global class name collisions (`.card` clashes!) |
| **CSS Modules (`Button.module.css`)** | Scopes class names automatically (`Button_btn__x9a`) | No name clashes! | Switching back-and-forth between CSS & JSX files |
| **Inline Styles (`style={{ color: "red" }}`)** | JS object passed to `style` | Good for truly dynamic values (e.g. progress `width: ${pct}%`) | No `:hover`, `@media` queries, or pseudo-classes! |
| **CSS-in-JS (Styled Components / Emotion)** | CSS inside JS template literals | Dynamic props styling | Runtime performance overhead |
| **Tailwind CSS (Utility-First)** | Ready-made utility classes directly in `className` | Super fast development, consistent design, tiny final CSS! | Long `className` strings initially |

---

## 4.2 Tailwind CSS Fundamentals & Utility-First Methodology

### What is Utility-First?
Purane CSS (**BEM** — *ek naming style jisme `.primary-card__title--large` jaise lambe class names banate the*) me aap alag `.css` file me 15 lines likhte the. **Tailwind CSS** me har utility class ek exact CSS property hoti hai:
- Spacing: `p-4` (`padding: 1rem`), `m-2` (`margin: 0.5rem`), `gap-4`
- Layout: `flex`, `items-center`, `justify-between`, `grid`, `grid-cols-3`
- Typography: `text-xl`, `font-bold`, `text-slate-800`
- Borders & Visuals: `rounded-xl`, `border`, `border-slate-200`, `shadow-sm`, `bg-blue-600`, `hover:bg-blue-700`

### Setup with Vite (Tailwind v4)
1. `npm install -D tailwindcss @tailwindcss/vite`
2. Add `tailwindcss()` plugin in `vite.config.js`.
3. Add `@import "tailwindcss";` at the top of `src/index.css`.

---

## 4.3 Responsive Design Using Tailwind Breakpoints

Tailwind **Mobile-First** hota hai! Matlab:
- Bina prefix wali class (`grid-cols-1`) **mobile (0px+)** ke liye hoti hai.
- Prefix wali classes **minimum screen width aur usse badi screens** par apply hoti hain:

| Prefix | Min Width | Typical Device |
| :--- | :--- | :--- |
| *(none)* | `0px+` | Mobile phone (Default) |
| `sm:` | `640px+` | Large phones |
| `md:` | `768px+` | Tablets |
| `lg:` | `1024px+` | Laptops |
| `xl:` | `1280px+` | Desktops |

```jsx
// Mobile par 1 column, Tablet par 2 columns, Laptop par 3 columns!
<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
  {courses.map((c) => <CourseCard key={c.id} {...c} />)}
</div>
```

---

## 4.4 Reusable UI Styling Patterns

Jab ek `<Button>` ke multiple variants (`primary`, `outline`, `danger`) chahiye hon, toh **variant lookup object** pattern sabse clean hota hai:

```jsx
const variants = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  outline: "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

export function Button({ variant = "primary", className = "", children, ...rest }) {
  return (
    <button
      className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
```
*(Pro Tip: Large apps me **`clsx`** aur **`tailwind-merge`** use karte hain taaki conflicting classes like `bg-blue-600 bg-red-600` cleanly merge ho jayein!)*

---

## 4.5 Accessibility (a11y) & Semantic HTML in React

**Accessibility (a11y)** ka matlab hai aapki website har user use kar sake — including screen-reader users aur keyboard-only users (`Tab` / `Enter` keys)!

### Semantic HTML & Accessibility Checklist
1. **Use Real `<button>` for Clicks, `<a href>` for Links!**
   - **BAD:** `<div onClick={handleSave}>Save</div>` → Keyboard `Tab` se focus nahi hoga, `Enter` press par nahi chalega, aur screen reader ise button nahi samjhega!
   - **GOOD:** `<button type="button" onClick={handleSave}>Save</button>`.
2. **Use Semantic Landmarks:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` (har cheez ko `<div>` mat banao!).
3. **Meaningful `alt` Text:** `<img src="/chart.png" alt="Student attendance bar chart" />`.
4. **Visible Focus Rings:** Keyboard users ko dikhna chahiye focus kahan hai (`focus:ring-2`). Never write `outline: none` without adding a replacement focus ring!
5. **`aria-*` Attributes:** Jab icon-only button ho (sirf ❌ icon), toh screen reader ke liye `aria-label="Close modal"` zaroor lagao!

---

## Common Mistakes & Debugging Traps

1. **Lowercase component name (`function card()`):** React treats lowercase tags as HTML tags (`<card>`), not your component! Always use PascalCase (`Card`).
2. **Mutating props inside child component:** Leads to crashes or unpredictable bugs — treat props as read-only!
3. **`{count && <Badge />}` when `count === 0`:** Renders `"0"` on screen instead of nothing. Use `{count > 0 && <Badge />}`.
4. **Forgetting mobile-first order in Tailwind:** Writing `md:p-2 p-6` makes mobile `p-6` and desktop `p-2` (that works), whereas putting `md:hidden block` hides on desktop — always think "mobile default, then `md:`, `lg:` overrides".

---

## Self-Test Exercises (With Answer Key)

1. **Q1:** Two sibling components `<FilterBar />` and `<ProductGrid />` need the same `searchText` value. Where should `useState` live?
2. **Q2:** Why does `<div onClick={openMenu}>Menu</div>` fail accessibility standards?
3. **Q3:** What does `<div className="p-2 md:p-6 lg:p-10">` apply on a `1200px` wide laptop screen?
4. **Q4:** Fix this JSX bug so nothing renders when `notifications` is `0`: `{notifications && <Alert count={notifications} />}`

<details>
<summary>Click to Reveal Answer Key</summary>

1. Lift the state up to their **nearest common parent** component (e.g., `<ProductPage />`) and pass `searchText` + `setSearchText` via props!
2. A `<div>` is not keyboard-focusable (`Tab`), does not trigger on `Enter`/`Space`, and screen readers don't announce it as interactive. Use `<button type="button">` instead.
3. **`p-10`** — because `lg:` applies at `1024px+` and overrides `md:` (`768px+`) and base (`p-2`).
4. `{notifications > 0 && <Alert count={notifications} />}` (or `{Boolean(notifications) && ...}`).

</details>

---

## Exam / Viva Quick Question Bank

1. **Q: What is "Lifting State Up" in React?**
   - **Ans:** Moving shared state from child components up to their closest common ancestor so multiple siblings can stay synchronized via props and callback handlers.
2. **Q: Explain Component Composition vs Inheritance.**
   - **Ans:** React recommends Composition — combining specialized components using `children` and JSX props rather than extending classes (`extends`) — because it is simpler, more flexible, and avoids rigid parent-child coupling.
3. **Q: What is Utility-First CSS (Tailwind CSS)?**
   - **Ans:** A styling methodology where small, single-purpose utility classes (`flex`, `p-4`, `text-blue-600`) are composed directly in markup instead of writing custom CSS class rules in separate stylesheets.
4. **Q: Why is Semantic HTML important in React?**
   - **Ans:** Tags like `<nav>`, `<main>`, `<button>`, and `<label>` provide built-in keyboard behavior, screen-reader accessibility, and clearer SEO structure compared to generic `<div>` tags.
