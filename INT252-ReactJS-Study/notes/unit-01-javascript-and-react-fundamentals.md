# Unit I: JS Refresher & React Basics (Visual Notes)

> **CO1** • **Practicals:** P1 & P2

```mermaid
flowchart LR
  JS["ES6+ JS (Copy Safely)"] --> V["Vite Setup"]
  V --> JSX["JSX (HTML in JS)"]
  JSX --> VD["Virtual DOM Diff"]
  VD --> DOM["Fast Real Screen"]
```

---

## Part A: JavaScript You Need for React

### 1. `let` & `const` (Block-Scoped)
- **EN:** Variables stay inside `{ }`. Use `const` by default, `let` if reassigned. Avoid `var`.
- **Hinglish:** `const` = locked dibba, `let` = whiteboard, `var` = purana buggy!
```js
const name = "Riya"; // fixed binding
let score = 0;       // can change
score = 10;          // OK
```

### 2. Arrow Functions (`=>`)
- **EN:** Shorter function syntax that keeps outer `this`.
- **Hinglish:** Function likhne ka chhota shortcut.
```js
const double = (n) => n * 2;          // 5 -> 10
const makeUser = (name) => ({ name }); // () needed for object!
```

### 3. Array Methods (No `for` Loops!)

| Method | Action (Hinglish) | Output | React Use |
| :--- | :--- | :--- | :--- |
| **`map()`** | Har item badlo | New array | Render list (`<li>`) |
| **`filter()`** | Chhanni (keep matching) | Smaller array | Delete item |
| **`reduce()`** | Sab jod ke 1 total | Single value | Cart total |
| **`find()`** | Pehla match dhoondho | 1 item | Select product |
| **`some()` / `every()`** | Koi 1 / sab pass? | `true`/`false` | Form checks |
| **`forEach()`** | Sirf loop, no return | `undefined` | Do NOT render JSX! |

### 4. Destructuring • Spread (`...`) • Rest (`...`)
- **EN:** Destructuring unpacks values. Spread copies/merges. Rest collects leftovers.
- **Hinglish:** Box kholo (`{}`), copy phailao (`...`), bacha ikattha karo (`...rest`).
```js
const { name, age = 18 } = user;     // Destructuring (object)
const [count, setCount] = [0, fn];   // Destructuring (array)
const next = [...list, "New"];       // Spread (new copy!)
const { pass, ...safe } = account;   // Rest (remove `pass`)
```

### 5. ES Modules (`export` / `import`)
- **EN:** Split code across files and share via named or default exports.
- **Hinglish:** Alag files = clean shelves; `export` bhejo, `import` lao.
```js
export const add = (a, b) => a + b;  // named (many)
export default function App() {}     // default (1 per file)
```

### 6. Immutability & Functional Programming
- **EN:** Never mutate old data; return new copies. Pure functions always give same output for same input.
- **Hinglish:** Original marksheet mat kaato — **photocopy** par edit karo!

| Avoid (Mutates Original) | Use in React (New Copy) |
| :--- | :--- |
| `arr.push(x)` | `[...arr, x]` |
| `arr.splice(i, 1)` | `arr.filter((_, idx) => idx !== i)` |
| `arr.sort()` | `[...arr].sort()` |
| `obj.a = 2` | `{ ...obj, a: 2 }` |

*(Higher-Order Function = function taking/returning a function, e.g., `map`.)*

### 7. Shallow vs Deep Copy & Referential Equality (`===`)

```mermaid
flowchart LR
  O["Box #101 {city:'Pune'}"] -- "Shallow {...o}" --> S["Shares inner city!"]
  O -- "structuredClone(o)" --> D["Fully separate copy!"]
```

- **EN:** `===` checks **memory address** for objects/arrays, not contents.
- **Hinglish:** Do alag boxes me same number ho tab bhi `{ a: 1 } === { a: 1 }` is **`false`**! Naya box do tabhi React update karega!
```js
const deep = structuredClone(user); // Safe nested clone
```

---

## Part B: React Fundamentals & Tooling

| Topic | EN (1 Line) | Hinglish (1 Line) |
| :--- | :--- | :--- |
| **SPA vs MPA** | 1 HTML page, zero full reloads | Click par sirf andar ka view badle |
| **Declarative UI** | Describe *what*, not DOM steps | Shart batao, React DOM sambhalega |
| **Components** | Small reusable UI functions | Website = Lego blocks |
| **Vite & Tooling** | Ultra-fast dev server + HMR + ESLint/Oxlint | Save karte hi instant update |
| **Folder Structure** | Group files by feature (`src/features/auth/`) | Ek feature = ek folder |
| **JSX** | HTML-like syntax inside JS | `className`, close tags `<img />`, JS in `{}` |
| **Render to DOM** | `createRoot(#root).render(<App />)` | `main.jsx` app ko screen par bithata hai |
| **Lifecycle** | Trigger → Render → Commit | State badli → socha → screen lagaya |
| **Virtual DOM** | In-memory copy diffed before DOM update | Sirf badla hua **ek bulb** badlo! |

### Tiny JSX + `key` Example
```jsx
function List({ items }) {
  return (
    <> {/* Fragment: no extra div */}
      {items.map((x) => (
        <p key={x.id} className="item">{x.name}</p> // key = roll number!
      ))}
    </>
  );
}
```
*(In dev, `<StrictMode>` runs components twice to catch bugs early — normal in dev only!)*

---

## Common Traps (1 Glance)

| Mistake | Fix |
| :--- | :--- |
| `items.push(x); setItems(items)` | `setItems([...items, x])` |
| `x => { a: 1 }` (returns `undefined`) | `x => ({ a: 1 })` |
| `for` / `if` inside JSX `{}` | Use `.map()` and `cond ? A : B` |
| `key={index}` on changing list | Use unique `key={item.id}` |

## Quick Viva Check

| Question | Short Answer |
| :--- | :--- |
| Why immutability? | React compares references (`===`); new copy triggers re-render. |
| Shallow vs Deep copy? | Shallow = top level only; Deep (`structuredClone`) = all nested levels. |
| Reconciliation? | Diffing old vs new Virtual DOM and updating only changed real DOM nodes. |
| `map()` vs `forEach()`? | `map()` returns new JSX array; `forEach()` returns `undefined`. |
