# Unit I: Refreshing JavaScript & React Fundamentals and Tooling

> **Course Outcome (CO1):** Explain ES6+ JavaScript features and immutability concepts relevant to React applications.
> **Syllabus Coverage:**
> - **Chapter 1 — Refreshing JavaScript:** Arrow Functions, `let` & `const`, Array Methods, Destructuring, Spread & Rest, ES Modules, Immutability, Functional Programming, Shallow vs Deep Copy, Referential Equality
> - **Chapter 2 — React Fundamentals and Tooling:** SPA vs MPA, Declarative UI, Component Architecture, Vite Setup, Modern Tooling, Feature-Based Folder Structure, JSX Syntax & Expressions, Rendering to DOM, Functional Components & Render Lifecycle, Virtual DOM & Reconciliation
> - **Practicals Covered:** Practical 1 & Practical 2

---

# Chapter 1: Refreshing JavaScript (ES6+ for React)

React ko samajhne ke liye modern JavaScript (ES6+) strong hona zaroori hai, kyunki React ka 90% code pure modern JavaScript hi hota hai!

## 1.1 Block-Scoped Variables (`let` and `const`)

### Simple English
- **`var` (Old / Avoid):** Function-scoped and suffers from confusing **hoisting** *(variable declaration upar chali jaati hai jisse `undefined` bugs aate hain)*. Can escape `{ if / for }` blocks!
- **`let` (Block-scoped, Reassignable):** Exists only inside `{ ... }`. Use when a value will change (like a loop counter).
- **`const` (Block-scoped, Cannot Reassign):** Default choice in React! Note: `const` locks the **variable binding**, NOT the inside properties of an object/array!

```js
const user = { name: "Riya" };
// user = { name: "Aarav" }; // ERROR! Reassigning const is not allowed
user.name = "Aarav";         // Allowed in JS, BUT avoid mutating directly in React!

if (true) {
  let score = 10;
}
// console.log(score); // ReferenceError: block ke bahar access nahi hoga!
```

---

## 1.2 Arrow Functions

Cleaner syntax for writing functions, plus **lexical `this`** *(arrow function apna alag `this` nahi banata, bahar wale scope ka `this` inherit karta hai)*.

```js
// Normal Function
function add(a, b) {
  return a + b;
}

// Arrow Function (Full body)
const addArrow = (a, b) => {
  return a + b;
};

// Implicit Return (1-line shortcut — React .map() me bahut use hota hai!)
const double = (n) => n * 2;
const makeUser = (name) => ({ name, active: true }); // () zaroori hai object return karne ke liye!
```

---

## 1.3 Array Iteration & Transformation Methods

React me lists render karne aur state update karne ke liye `for` loops ki jagah ye immutable array methods use hote hain:

| Method | Kya Karta Hai? (Hinglish) | Returns | React Use Case |
| :--- | :--- | :--- | :--- |
| **`map()`** | Har element ko transform karke **naya array** banata hai | New Array (same length) | `items.map(item => <li key={item.id}>{item.name}</li>)` |
| **`filter()`** | Sirf condition pass karne wale items rakhta hai | New Array (filtered) | Delete item from list: `items.filter(i => i.id !== id)` |
| **`reduce()`** | Poore array ko jod ke ek single value banata hai | Single Value (sum, object) | Cart total price calculate karna |
| **`find()`** | Condition match karne wala **pehla item** deta hai | Single Item / `undefined` | Selected product dhoondhna |
| **`some()` / `every()`** | Koi ek (`some`) ya sabhi (`every`) match karte hain? | `true` / `false` | Form checks (e.g. koi field empty toh nahi?) |
| **`forEach()`** | Sirf loop chalata hai; **kuch return nahi karta** | `undefined` | JSX render karne ke liye USE MAT KARO! |

```js
const cart = [
  { id: 1, name: "Book", price: 300, qty: 2 },
  { id: 2, name: "Pen", price: 50, qty: 3 },
];

const names = cart.map((item) => item.name); // ["Book", "Pen"]
const expensive = cart.filter((item) => item.price > 100); // [{ id: 1, ... }]
const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0); // 750
```

---

## 1.4 Destructuring Assignments

Object ya Array se values seedha variables me nikaalne ka clean shortcut (React `props` me har jagah dikhta hai!).

```js
// 1. Object Destructuring (with renaming & default value)
const student = { name: "Karan", marks: 92 };
const { name, marks, city = "Delhi" } = student;
const { name: studentName } = student; // Renaming

// React Component me Props Destructuring:
function Badge({ label, color = "blue" }) {
  return <span style={{ color }}>{label}</span>;
}

// 2. Array Destructuring (Position matters — useState me use hota hai!)
const [count, setCount] = [0, () => {}];
```

---

## 1.5 Spread (`...`) & Rest (`...`) Operators

Dono `...` dikhte hain, par kaam opposite karte hain:
- **Spread (`...`):** Package khol ke elements ko **phaila (copy/merge)** deta hai.
- **Rest (`...`):** Bache hue elements ko ek **naya packet** me ikattha kar leta hai.

```js
// SPREAD: Copy & update without changing original!
const nums = [1, 2, 3];
const moreNums = [...nums, 4, 5]; // [1, 2, 3, 4, 5]

const user = { name: "Riya", age: 20 };
const updatedUser = { ...user, age: 21 }; // { name: "Riya", age: 21 }

// REST: Collect remaining props or arguments
const { password, ...safeUser } = { name: "Riya", password: "123", role: "student" };
// safeUser => { name: "Riya", role: "student" }
```

---

## 1.6 ES Modules (`import` / `export`)

Code ko clean files me baantne ke liye ES Modules use hote hain:

```js
// mathUtils.js
export const PI = 3.14;                      // Named export
export function square(x) { return x * x; }  // Named export
export default function greet(n) { return `Hi ${n}`; } // Default export (max 1 per file!)

// App.js
import greet, { PI, square as sq } from "./mathUtils.js";
```

---

## 1.7 Immutability & Functional Programming in React

### Simple English
**Immutability** means **never modifying existing data in-place**; instead, create a **new copy** with the desired changes.
**Functional Programming** relies on **Pure Functions** *(same input → always same output, no hidden changes outside the function)* and **Higher-Order Functions** *(functions taking or returning functions, like `map`/`filter`)*.

### Hinglish Rule: React Me Original Array/Object Kabhi Mutate Mat Karo!

| Mutating (AVOID in React!) | Immutable (USE in React!) |
| :--- | :--- |
| `arr.push(x)` | `[...arr, x]` |
| `arr.splice(i, 1)` | `arr.filter((_, idx) => idx !== i)` |
| `arr.sort()` *(changes original array!)* | `[...arr].sort()` or `arr.toSorted()` |
| `obj.name = "New"` | `{ ...obj, name: "New" }` |

---

## 1.8 Shallow Copy vs Deep Copy & Referential Equality

### 1. Referential Equality (`===`)
JavaScript compares **primitives** (`"a" === "a"`, `5 === 5`) by **value**, but compares **objects & arrays** by **memory address (reference)**!

```js
const a = { count: 1 };
const b = { count: 1 };
console.log(a === b); // FALSE! (Alag memory locations!)

const c = a;
c.count = 2;
console.log(a === c); // TRUE! (Same memory address!)
```
**Why React Cares:** React checks `oldState === newState` using `Object.is()`. Agar aapne `user.name = "Aman"` mutate karke `setUser(user)` call kiya, toh memory reference same rahegi — **React ko lagega kuch badla hi nahi, aur screen update nahi hogi!** Hamesha naya object do: `setUser({ ...user, name: "Aman" })`.

### 2. Shallow Copy vs Deep Copy
- **Shallow Copy (`{ ...obj }`, `[...arr]`, `Object.assign`):** Sirf **first (top) level** copy karta hai. Andar wale nested objects abhi bhi purane memory address ko share karte hain!
  ```js
  const student = { name: "Amit", address: { city: "Pune" } };
  const copy = { ...student };
  copy.address.city = "Mumbai"; // DANGER! student.address.city bhi "Mumbai" ho gaya!
  ```
- **Deep Copy (`structuredClone()`):** Nested levels ko bhi completely naya clone banata hai!
  ```js
  const safeDeepCopy = structuredClone(student); // Modern JS built-in!
  safeDeepCopy.address.city = "Jaipur"; // student.address.city abhi bhi safe hai!
  ```
  *(Note: Purani `JSON.parse(JSON.stringify(obj))` trick `Date`, `undefined`, aur functions ko uda deti hai — `structuredClone` much better hai, aur React updates me nested spread `{ ...student, address: { ...student.address, city: "Jaipur" } }` sabse fast hota hai!)*

---

# Chapter 2: React Fundamentals and Tooling

## 2.1 Single Page Applications (SPA) vs Multi Page Applications (MPA)

| Feature | MPA (Traditional Website) | SPA (React App) |
| :--- | :--- | :--- |
| **Page Navigation** | Har click par server se naya `.html` page aata hai (full browser reload / white flash!) | Sirf ek `index.html` load hota hai; JS bina reload kiye view swap karta hai |
| **Speed After Load** | Slower transitions | App-like instant transitions! |
| **SEO Default** | Strong (server sends full HTML) | Weak without SSR (Next.js solves this!) |

---

## 2.2 React Philosophy & Declarative UI Paradigm

- **Imperative UI:** *"Find `<p id='msg'>`, change text to 'Saved', add class 'green', hide button."* (Step-by-step DOM instructions).
- **Declarative UI (React):** *"When `isSaved` is `true`, display `<p className='green'>Saved</p>`."* You declare the target state; React handles DOM manipulation!
- **Component-Based Architecture:** Poora UI chhote independent Lego blocks (`Navbar`, `Sidebar`, `Card`) me divide hota hai, jisse code reusable aur easy-to-test rehta hai.

---

## 2.3 Setting Up React with Vite & Modern Tooling

**Why Vite?** Purana Create React App (CRA) slow tha aur deprecated ho chuka hai. **Vite** (French for "fast") browser ke native **ES Modules** use karta hai jisse dev server milliseconds me start hota hai aur **HMR (Hot Module Replacement — save karte hi screen update bina state khoye)** super fast chalta hai!

```bash
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
npm run dev
```

### Modern Tooling Ecosystem
- **Vite:** Bundler & Dev Server (`vite build` uses Rollup/Rolldown under the hood).
- **ESLint / Oxlint:** Unused variables, missing dependencies, aur React bug patterns pakadta hai.
- **Prettier:** Code formatting auto-clean rakhta hai.
- **React Developer Tools:** Browser extension jisse component tree aur live state inspect karte hain.

---

## 2.4 Feature-Based Project Folder Structure

Chhote apps me files `components/` aur `hooks/` me rakh sakte ho, par **industry-standard scalable React apps** **Feature-Based Structure** follow karti hain (ek feature ka sara code ek jagah):

```text
my-react-app/
├── index.html               # Single HTML shell (<div id="root"></div>)
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx             # App entry point (mounts React into #root)
    ├── App.jsx              # Root component
    ├── components/          # Shared reusable UI (Button.jsx, Modal.jsx)
    ├── hooks/               # Shared custom hooks (useDebounce.js)
    ├── utils/               # Pure helper functions
    └── features/            # Feature-based folders!
        ├── auth/
        │   ├── LoginForm.jsx
        │   └── useAuth.js
        └── courses/
            ├── CourseList.jsx
            └── courseApi.js
```

---

## 2.5 JSX Syntax & Expressions

**JSX (JavaScript XML)** lets you write HTML-like syntax inside JavaScript. Browser JSX directly nahi samajhta — Vite/Babel ise `React.createElement(...)` calls me convert karta hai!

### 5 Golden Rules of JSX
1. **Return a Single Root Element:** Use a wrapper `<div>` or **Fragment `<>...</>`** (no extra DOM node!).
2. **Close Every Tag:** `<img />`, `<input />`, `<br />` must be self-closed.
3. **CamelCase Attributes:** Use `className` (not `class`), `htmlFor` (not `for`), `onClick` (not `onclick`).
4. **JavaScript Expressions Inside `{}`:**
   - Allowed (Expressions returning a value): `{2 + 2}`, `{user.name}`, `{isReady ? "Yes" : "No"}`, `{items.map(...)}`.
   - NOT Allowed (Statements): `{if (...) {}}`, `{for (...) {}}`.
5. **Comments in JSX:** `{/* Write comments like this */}`.

---

## 2.6 Rendering Components into the DOM & Render Lifecycle

```jsx
// src/main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```
*(Note: `<StrictMode>` dev mode me components ko intentionally 2 baar run karta hai taaki impure code ya missing cleanup bugs turant pakde ja sakein! Production me ye double-run nahi hota.)*

### React's 3-Step Render Lifecycle
1. **Trigger:** App starts (`createRoot.render`) OR `setState` updates a component's state.
2. **Render:** React calls your functional component (`App()`) to calculate what the new JSX/Virtual DOM should look like. *(Pure calculation — screen abhi update nahi hui!)*
3. **Commit:** React applies ONLY the changed differences to the real browser DOM!

---

## 2.7 Virtual DOM & Reconciliation Process

### Simple English
Real DOM updates in browsers are relatively expensive (recalculating CSS layouts & repainting pixels). React keeps a lightweight JavaScript object copy of the UI called the **Virtual DOM (VDOM)**.

### Hinglish Analogy: Blueprint Compare Karna
Socho aap ghar renovate kar rahe ho. Poora ghar tod ke naya banana slow aur mehenga hai! Iske bajay aap purane aur naye **blueprint (Virtual DOM)** ko side-by-side compare karte ho — sirf jis kamre ki deewar badli hai, sirf usi ko change karte ho!

```text
State Updates ──► New Virtual DOM Tree created
                  │
                  ▼  (Diffing Algorithm / React Fiber)
Compare New VDOM vs Previous VDOM
                  │
                  ▼  (Reconciliation)
Update ONLY changed nodes in Real Browser DOM!
```

### Why the `key` Prop Is Critical in Lists!
Jab aap `.map()` se list render karte ho, React ko har `<li>` par ek **unique, stable `key`** chahiye (jaise `item.id`) taaki wo samajh sake kaunsa item add, delete, ya move hua hai. **Array index (`key={index}`) avoid karo** agar list reorder, filter, ya delete hoti ho!

---

## Common Mistakes & Debugging Traps

1. **Mutating state arrays with `.push()` / `.sort()`:** React misses the change because the reference (`===`) stayed identical!
2. **Returning an object from an arrow function without `()`:** `x => { a: 1 }` treats `{}` as a function block, returning `undefined`! Always write `x => ({ a: 1 })`.
3. **Using `for` loops or `if` inside JSX `{}`:** Use `.map()` and ternary `cond ? A : B`.
4. **Using `key={index}` on dynamic lists:** Causes wrong input states or weird bugs when items are deleted or sorted.

---

## Self-Test Exercises (With Answer Key)

1. **Q1:** What will `console.log([1, 2] === [1, 2])` output and why?
2. **Q2:** Fix this buggy state update: `items.push("React"); setItems(items);`
3. **Q3:** You wrote `const getObj = (id) => { id: id };`. Why does `getObj(5)` return `undefined`?
4. **Q4:** Why does React `<StrictMode>` appear to run `console.log` twice in development?

<details>
<summary>Click to Reveal Answer Key</summary>

1. **`false`** — JavaScript compares arrays/objects by memory reference (`===`), and two separate array literals occupy different memory addresses.
2. **`setItems((prev) => [...prev, "React"]);`** — creates a brand-new array reference immutably!
3. Curly braces `{}` after `=>` are parsed as a function body block, not an object literal. Wrap it in parentheses: `const getObj = (id) => ({ id });`.
4. In development, `<StrictMode>` intentionally double-invokes component functions and effects to help catch impure rendering logic and missing `useEffect` cleanups early. It does not happen in production builds.

</details>

---

## Exam / Viva Quick Question Bank

1. **Q: Differentiate between Shallow Copy and Deep Copy.**
   - **Ans:** Shallow copy (`{...obj}`, `[...arr]`) duplicates only top-level properties, so nested objects still share memory references with the original. Deep copy (`structuredClone(obj)`) recursively clones every nested level independently.
2. **Q: What is Virtual DOM and Reconciliation?**
   - **Ans:** The Virtual DOM is an in-memory JavaScript representation of the real DOM. Reconciliation is the diffing process React uses to compare the previous and next Virtual DOM trees and commit only the minimal required updates to the browser DOM.
3. **Q: Differentiate between Imperative and Declarative UI.**
   - **Ans:** Imperative programming specifies exact step-by-step DOM commands to mutate the UI, while Declarative programming (React) describes the desired UI for a given state and lets React synchronize the DOM automatically.
4. **Q: Why is `map()` preferred over `forEach()` in JSX?**
   - **Ans:** `forEach()` returns `undefined` and mutates externally, whereas `map()` returns a new array of React elements that JSX can directly render.
