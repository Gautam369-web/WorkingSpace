# Unit II: Component Design & Styling (Visual Notes)

> **CO2** • **Practicals:** P3 & P4

```mermaid
flowchart TD
  P["Parent (Shared State)"] --> C1["Card (Props: Pizza)"]
  P --> C2["Card (Props: Burger)"]
  P --> C3["Card (Props: Chai)"]
```

---

## Part A: Component Design

### 1. Functional Components & Props
- **EN:** Capitalized JS function returning JSX. Props are read-only Parent → Child inputs.
- **Hinglish:** 1 card design, alag **props** daal ke 100 cards banao! Child props badal nahi sakta.
```jsx
function Card({ title, price = 0 }) {
  return <div><h3>{title}</h3><p>₹{price}</p></div>;
}
```

### 2. Composition (`children` & Slots)
- **EN:** Pass any JSX inside `<Box>...</Box>` or as named props (`header={...}`).
- **Hinglish:** Photo frame (`<Box>`) ke andar kuch bhi fit kar do! (Composition > Inheritance.)
```jsx
function Box({ children }) {
  return <div className="border p-4">{children}</div>;
}
```

### 3. Conditional Rendering (4 Ways)

| Way | Syntax | Use When |
| :--- | :--- | :--- |
| Early `if` | `if (!user) return <Login />;` | Loading / Empty / Guard |
| Ternary | `ok ? "Yes" : "No"` | 2 options |
| `&&` | `count > 0 && <Badge />` | Show or nothing |
| Map object | `colors[status]` | 3+ statuses |

### 4. Lifting State Up
- **EN:** Move shared state to the nearest common **Parent** of two sibling components.
- **Hinglish:** Do bhaiyon ka shared TV remote **Papa (Parent)** ke paas rakho!
```mermaid
flowchart LR
  S1["Sibling A (Input)"] -- "onChange" --> Par["Parent (useState)"]
  Par -- "value prop" --> S2["Sibling B (Display)"]
```

### 5. Responsibility Boundaries
- **EN:** Split **UI components** (display only) from **Feature/Container components** (state + API).
- **Hinglish:** Ek file me 300 lines mat bharo — dikhane wala box alag, logic alag!

---

## Part B: Styling & Accessibility

### 1. Styling Approaches in React

| Approach | Speed | Best For |
| :--- | :--- | :--- |
| **Plain CSS** | Easy | Tiny apps (class names can clash!) |
| **CSS Modules** | Scoped | No class name clashes (`Card.module.css`) |
| **Inline `style={{}}`** | Dynamic | Live numbers (e.g., progress `width`), no `:hover` |
| **CSS-in-JS** | Flexible | Older projects (runtime cost) |
| **Tailwind CSS** | **Fastest** | Modern apps (utility classes directly in JSX) |

### 2. Tailwind Utility-First & Breakpoints (Mobile-First!)
- **EN:** Combine small utility classes directly in `className`. Unprefixed = mobile; prefixes apply upward.
- **Hinglish:** Alag CSS file ke bajay tag par chhote stickers chipkao!

| Prefix | Min Width | Screen | Example |
| :--- | :--- | :--- | :--- |
| *(none)* | `0px` | Phone | `grid-cols-1` |
| `sm:` | `640px` | Big phone | `sm:grid-cols-2` |
| `md:` | `768px` | Tablet | `md:grid-cols-2` |
| `lg:` | `1024px` | Laptop | `lg:grid-cols-3` |
| `xl:` | `1280px` | Desktop | `xl:grid-cols-4` |

```jsx
<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" />
```

### 3. Reusable UI Styling Pattern (Variants)
```jsx
const btn = { blue: "bg-blue-600 text-white", red: "bg-red-600 text-white" };
const Button = ({ color = "blue", ...p }) => <button className={`px-4 py-2 rounded ${btn[color]}`} {...p} />;
```

### 4. Accessibility (a11y) & Semantic HTML
- **EN:** Build apps usable with keyboard (`Tab`/`Enter`) and screen readers.
- **Hinglish:** Har koi website chala sake — mouse ke bina bhi!

| Bad | Good |
| :--- | :--- |
| `<div onClick={save}>Save</div>` | `<button type="button" onClick={save}>Save</button>` |
| `<div>` for everything | `<header>`, `<nav>`, `<main>`, `<footer>` |
| `<img src="a.png" />` | `<img src="a.png" alt="Sales chart" />` |
| `<button>X</button>` | `<button aria-label="Close">X</button>` |

---

## Common Traps (1 Glance)

| Mistake | Fix |
| :--- | :--- |
| `function card()` (lowercase) | `function Card()` (Capital!) |
| `props.price = 10` (mutating prop) | Props are read-only; ask Parent via callback |
| `{count && <Badge />}` (`0` prints!) | `{count > 0 && <Badge />}` |

## Quick Viva Check

| Question | Short Answer |
| :--- | :--- |
| Props vs State? | Props come from Parent (read-only); State is internal & changeable. |
| Lifting state up? | Moving shared state to nearest common Parent of siblings. |
| Utility-first CSS? | Applying small single-purpose classes (`p-4 flex`) directly in JSX. |
| Why semantic HTML? | Built-in keyboard support, screen-reader meaning, and better SEO. |
