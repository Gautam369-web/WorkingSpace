# Unit I: JavaScript Basics & React Start (Bilkul Zero Se!)

> **Is Unit me kya seekhoge?**
> 1. React shuru karne se pehle kaunsi **JavaScript cheezein** aani chahiye (Chapter 1)
> 2. **React kya hota hai**, Vite se app kaise banta hai, aur screen par kaise dikhta hai (Chapter 2)
> **Practical:** Practical 1 & Practical 2
> **Course Outcome (CO1):** Explain ES6+ JavaScript features and immutability concepts relevant to React applications.

---

# Chapter 1: JavaScript Refresher (React Me Kaam Aane Wali JS)

---

## 1.1 `let` aur `const` (Data Store Karne Ke Dibbe)

**Ye kya hai?**
Variables data store karne ke **dibbe (boxes)** hote hain.

**Real-Life Example:**
- **`let`** = Whiteboard (mitakar naya value likh sakte ho — jaise game ka score!).
- **`const`** = Permanent marker (ek baar jo rakh diya, us dibbe ko badal nahi sakte — jaise aapka date of birth!).
- **`var`** (purana tareeka — **mat use karo!**) = Ye `{ }` kamre ke bahar nikal jata hai aur bugs banata hai.

**Chhota Code:**
```js
const name = "Rahul";
let score = 0;
score = 10; // ✅ Theek hai! let badal sakta hai

if (true) {
  let secret = "hi";
}
// console.log(secret); // ❌ Error! secret sirf `{ }` block ke andar zinda hai
```

**Har Line Ka Matlab:**
- Line 1: `name` dibbe me `"Rahul"` rakha (`const` hai, toh `name = "Amit"` error dega).
- Line 2–3: `score` pehle `0` tha, phir badal kar `10` kar diya (`let` hai, allowed!).
- Line 5–7: `secret` sirf `{ }` (block) ke andar milta hai — isi ko **block-scoped variable** kehte hain!

**Ek Important Trick (Objects with `const`):**
```js
const user = { name: "Rahul" };
// user = { name: "Amit" }; // ❌ Error (naya dibba nahi de sakte)
user.name = "Amit";         // ✅ JS me chalta hai, PAR React me aisa direct mat badlo! (Section 1.7 dekho)
```

---

## 1.2 Arrow Functions (Chhota Function Likhne Ka Tareeka)

**Ye kya hai?**
Normal `function` ko short aur clean tareeke se likhne ka shortcut (`=>`).

**Chhota Code:**
```js
// Purana tareeka:
function doubleOld(n) {
  return n * 2;
}

// Naya Arrow Function tareeka:
const double = (n) => n * 2;

console.log(double(5)); // Output: 10
```

**Har Line Ka Matlab:**
- `(n)` = input number.
- `=>` = arrow ("isko badal kar ye do").
- `n * 2` = sidha return hone wala answer (agar sirf 1 line hai toh `return` aur `{ }` likhna zaroori nahi!).

**Object Return Karne Ki Trick:**
```js
const makeUser = (name) => ({ name: name }); // `( )` lagao, warna JS `{ }` ko function block samjhega!
```
*(Bonus: Arrow function apna alag `this` nahi banata — bahar wale scope ka `this` use karta hai.)*

---

## 1.3 Array Methods (List Ke Saath Kaam Karna)

**Ye kya hai?**
React me data aksar **list (array)** me hota hai (jaise 10 products, 5 friends). Un lists par kaam karne ke ready-made tools:

| Tool | Real-Life Kaam (1 Line Me!) | Kya Wapas Deta Hai? |
| :--- | :--- | :--- |
| **`map()`** | Har item ko badal ke **nayi list** banao | Nayi list (same size) |
| **`filter()`** | Chhanni (strainer) — sirf pass hone wale items rakho | Chhoti nayi list |
| **`reduce()`** | Poori list jod ke **1 final total** banao | 1 answer (jaise bill sum) |
| **`find()`** | List me se **pehla matching item** dhoondho | 1 item (ya `undefined`) |
| **`some()`** | Kya *kam se kam 1* item pass hota hai? | `true` ya `false` |
| **`every()`** | Kya *saare* items pass hote hain? | `true` ya `false` |
| **`forEach()`** | Sirf loop chalao, kuch wapas **mat** do | `undefined` (React screen list ke liye **mat** use karo!) |

**Chhota Code:**
```js
const prices = [100, 200, 50];

const doublePrices = prices.map((p) => p * 2);         // [200, 400, 100]
const bigPrices = prices.filter((p) => p >= 100);      // [100, 200]
const total = prices.reduce((sum, p) => sum + p, 0);   // 350
const firstBig = prices.find((p) => p > 100);          // 200
```

**Screen Par / Output:**
- `doublePrices` → `[200, 400, 100]`
- `bigPrices` → `[100, 200]` (`50` chhanni se bahar!)
- `total` → `350` (`0 + 100 + 200 + 50`)
- Original `prices` list bilkul change **nahi** hui!

---

## 1.4 Destructuring (Bag Khol Ke Cheezein Seedha Nikalna)

**Real-Life Example:**
Baar-baar `student.name`, `student.age`, `student.city` bolne se accha hai — bag ek baar khol lo aur seedha `name`, `age`, `city` pakad lo!

```js
// Object se nikalna:
const student = { name: "Riya", age: 20 };
const { name, age, city = "Delhi" } = student;
console.log(name, age, city); // Output: Riya 20 Delhi

// Array se nikalna (position ke hisaab se!):
const colors = ["red", "blue"];
const [first, second] = colors;
console.log(first, second); // Output: red blue
```
**React me kahan dikhega?**
- Props me: `function Card({ title, price })`
- State me: `const [count, setCount] = useState(0)`

---

## 1.5 Spread (`...`) aur Rest (`...`)

Dono me 3 dots (`...`) lagte hain:
- **Spread (`...`) = Phailana / Copy karna**
- **Rest (`...`) = Bacha hua sab ikattha karna**

```js
// SPREAD (copy + naya item add bina purana badle):
const oldFruits = ["apple", "mango"];
const newFruits = [...oldFruits, "banana"];
// oldFruits => ["apple", "mango"]
// newFruits => ["apple", "mango", "banana"]

// SPREAD with object (sirf age badlo, baaki same rakho):
const user = { name: "Riya", age: 20 };
const updated = { ...user, age: 21 };
// updated => { name: "Riya", age: 21 }

// REST (password alag nikalo, baaki sab `safeUser` bag me daalo):
const { password, ...safeUser } = { name: "Riya", role: "student", password: "123" };
// safeUser => { name: "Riya", role: "student" }
```

---

## 1.6 ES Modules (`export` aur `import`)

**Real-Life Example:**
Jaise saare kapde ek almari me nahi bhar dete — alag shelves rakhte ho (`shirts`, `shoes`). Waise hi code ko alag files me rakh kar **`export`** (bhejna) aur **`import`** (mangwana) karte hain!

```js
// file: math.js
export const add = (a, b) => a + b;      // Named export (kitne bhi ho sakte hain)
export default function hi() { return "Hello"; } // Default export (1 file me sirf 1!)

// file: App.js
import hi, { add } from "./math.js";
console.log(hi(), add(2, 3)); // Output: Hello 5
```

---

## 1.7 Immutability & Functional Programming (React Ka Sabse Bada Rule!)

**Ye kya hai?**
**Immutability** ka simple matlab: **Purani cheez ko direct edit mat karo — uski nayi copy bana ke edit karo!**

**Real-Life Example:**
Agar teacher aapko original marksheet de, toh aap pen se usi par kaat-peet nahi karte — aap **photocopy** banate ho aur us par correction karte ho!

| ❌ React Me MAT Karo (Purana Badal Deta Hai) | ✅ React Me YE Karo (Nayi Copy Banata Hai) |
| :--- | :--- |
| `list.push("new")` | `[...list, "new"]` |
| `list.splice(0, 1)` | `list.filter((_, i) => i !== 0)` |
| `list.sort()` | `[...list].sort()` |
| `user.name = "Aman"` | `{ ...user, name: "Aman" }` |

**Functional Programming (2 simple ideas):**
- **Pure Function:** Same input doge toh hamesha same answer dega, aur bahar koi cheez nahi badlega (`add(2, 3)` hamesha `5` dega!).
- **Higher-Order Function:** Aisa function jo doosre function ko input me le (jaise `map((x) => x * 2)`!).

---

## 1.8 Shallow Copy, Deep Copy aur Referential Equality (`===`)

### Part 1: Referential Equality (`===`)
Computer har object/array ko memory me ek **Ghar Ka Address** deta hai:
```js
const box1 = { num: 1 }; // Ghar number #101
const box2 = { num: 1 }; // Ghar number #202

console.log(box1 === box2); // false! (Andar 1 hi hai, par ghar alag hain!)
console.log(box1 === box1); // true! (Same ghar!)
```
**React isse kyun poochta hai?**
React sirf itna check karta hai: *"Kya purana ghar aur naya ghar alag hain?"*
- Agar aapne `box1.num = 2` karke `setBox(box1)` diya → Ghar #101 abhi bhi #101 hi hai! **React screen update nahi karega!**
- Agar aapne `setBox({ ...box1, num: 2 })` diya → Naya ghar #303 bana! **React turant screen update karega!**

### Part 2: Shallow Copy vs Deep Copy
- **Shallow Copy (`{ ...user }`):** Sirf bahar wale level ki nayi copy banata hai — andar ka nested object purane ghar se hi juda rehta hai!
  ```js
  const user = { name: "Amit", address: { city: "Pune" } };
  const shallow = { ...user };
  shallow.address.city = "Delhi"; // ⚠️ user.address.city bhi "Delhi" ho gaya!
  ```
- **Deep Copy (`structuredClone(user)`):** Andar ke saare nested objects ko bhi bilkul alag naya clone banata hai!
  ```js
  const deep = structuredClone(user);
  deep.address.city = "Jaipur"; // ✅ user.address.city safe raha!
  ```
  *(React me nested update ke liye spread bhi use karte hain: `{ ...user, address: { ...user.address, city: "Jaipur" } }`.)*

---

# Chapter 2: React Fundamentals & Tooling (Pehla React App Samjho!)

---

## 2.1 SPA vs MPA (Single Page vs Multi Page)

| Cheez | MPA (Purani Website) | SPA (React App) |
| :--- | :--- | :--- |
| **Click karne par** | Poora page white flash hokar dubara load hota hai | Sirf andar ka box badalta hai — **NO reload!** |
| **Files** | Har page ka alag `.html` file | Sirf 1 `index.html` file |
| **Feel** | Slow web page jaisa | Smooth mobile app (YouTube/Instagram) jaisa! |

---

## 2.2 Declarative UI & Component-Based Architecture

- **Imperative (Old JS):** *"Div dhoondho, text badlo, color red karo."* (Step-by-step mazdoori).
- **Declarative (React):** *"Agar `isError` hai toh lal text dikhao."* (Sirf result batao, React khud karega!).
- **Component-Based:** Poori website ko chhote **Lego blocks** (`<Navbar />`, `<Card />`, `<Footer />`) me tod ke banana.

---

## 2.3 Vite Setup & Modern Tooling

React app banana ab 3 lines ka kaam hai using **Vite** (super-fast dev tool jo code save karte hi bina reload screen update karta hai — isse **HMR / Hot Module Replacement** kehte hain!):

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```
- **ESLint / Oxlint:** Code me galtiyan dikhane wala checker.
- **Prettier:** Code ko sundar align karne wala tool.
- **React DevTools:** Browser extension jo React boxes inspect karne me madad karta hai.

---

## 2.4 Feature-Based Folder Structure (Project Me Kya Kahan Hota Hai?)

```text
my-app/
├── index.html          # Akela HTML page jisme <div id="root"></div> hota hai
├── package.json        # Installed tools aur commands ("dev", "build")
├── vite.config.js      # Vite settings
└── src/
    ├── main.jsx        # Starting file: App ko screen par bithata hai!
    ├── App.jsx         # Main root box
    ├── components/     # Sab jagah kaam aane wale boxes (Button.jsx)
    ├── hooks/          # Custom helper hooks
    ├── utils/          # Simple JS helper functions
    └── features/       # Feature-wise folders! (Best practice)
        ├── login/      # Login ka sara code ek jagah
        └── courses/    # Courses ka sara code ek jagah
```

---

## 2.5 JSX Syntax & Expressions (JS Ke Andar HTML!)

**JSX** ek shortcut hai jisse aap JS function ke andar seedha HTML jaisa code likh sakte ho:

```jsx
function Welcome() {
  const userName = "Gautam";
  return (
    <>
      <h1 className="title">Hello, {userName}!</h1>
      <p>2 + 2 = {2 + 2}</p>
    </>
  );
}
```
**Bas Ye 5 Simple Rules Yaad Rakho:**
1. Return karte waqt **1 parent tag** hona chahiye (`<div>...</div>` ya khaali `<>...</>`).
2. Har tag close karo (`<img />`, `<input />`, `<br />`).
3. `class` ki jagah **`className`**, `for` ki jagah **`htmlFor`**, `onclick` ki jagah **`onClick`**.
4. `{ }` ke andar **value dene wali JS** likho (`{name}`, `{2+2}`, `{ok ? "Yes" : "No"}`). Direct `if` ya `for` loop `{ }` me nahi likh sakte!
5. Comment aise likho: `{/* mera note */}`.

---

## 2.6 Screen Par Render Kaise Hota Hai? (DOM & Render Lifecycle)

`src/main.jsx` me React ko bataya jata hai ki kahan render hona hai:
```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```
**Har line ka matlab:**
- `document.getElementById("root")` → `index.html` wala khaali `<div id="root">` pakdo.
- `.render(<App />)` → Us div ke andar apna `<App />` component fit kar do!
- `<StrictMode>` → Development time me extra safety checker (galtiyan pakadne ke liye code ko 2 baar run karta hai; live website me 1 hi baar chalta hai!).

**3-Step Render Lifecycle:**
1. **Trigger:** App start hua ya data (`state`) badla.
2. **Render:** React component function dubara chala kar naya UI sochta hai.
3. **Commit:** React sirf badli hui cheez asli screen par laga deta hai!

---

## 2.7 Virtual DOM & Reconciliation (React Fast Kyun Hai?)

**Real-Life Example:**
Agar aapke ghar ke **ek kamre ka bulb** fuse ho jaye, toh aap poora ghar tod ke naya nahi banate — sirf wo **ek bulb** badalte ho!

1. React browser ki real screen (DOM) ko seedha bar-bar nahi chhoota.
2. Pehle memory me ek halki nakli copy banata hai → **Virtual DOM**.
3. Data badalne par purani copy aur nayi copy ko milata (compare karta) hai → **Reconciliation (Diffing)**.
4. Real screen par **sirf wahi ek badla hua text/button** update karta hai!

**List me `key` kyun lagate hain?**
`items.map((item) => <li key={item.id}>{item.name}</li>)` — `key` har item ka **Roll Number** hai taaki React ko pata rahe kaunsa item add/delete hua!

---

## Self-Test (Check Karo Kitna Samajh Aaya!)

1. **Q1:** `{ a: 1 } === { a: 1 }` ka output `true` hoga ya `false`? Kyun?
2. **Q2:** List me naya item add karne ke liye `list.push("Hi")` sahi hai ya `[...list, "Hi"]`?
3. **Q3:** JSX me `class="box"` likhna chahiye ya `className="box"`?

<details>
<summary>Click karke Answer Dekho</summary>

1. **`false`!** Kyunki JS objects ko memory address (ghar number) se compare karta hai.
2. **`[...list, "Hi"]`** — Kyunki React ko nayi array copy chahiye tabhi screen update hogi!
3. **`className="box"`** — Kyunki JS me `class` word pehle se reserved hai.

</details>

---

## Exam / Viva Quick Answers

1. **What is Immutability?** — Never modifying original objects/arrays directly; always creating a new copy with updates (`...spread`, `map`, `filter`) so React can detect state changes via reference comparison (`===`).
2. **Shallow vs Deep Copy?** — Shallow copy (`{...obj}`) copies only top level (nested objects still share reference). Deep copy (`structuredClone`) clones all nested levels independently.
3. **What is Virtual DOM & Reconciliation?** — Virtual DOM is an in-memory JS copy of the real DOM. Reconciliation compares old vs new Virtual DOM and updates only changed parts in the browser DOM.
4. **Why `map()` instead of `forEach()` in JSX?** — `map()` returns a new array of JSX elements to render; `forEach()` returns `undefined`.
