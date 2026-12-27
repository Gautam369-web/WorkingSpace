# Unit III: States, Events & Hooks (App Ko Interactive Banana!)

> **Is Unit me kya seekhoge?**
> 1. Button clicks (**Events**) aur component ki memory (**`useState`**) kaise kaam karti hai (Chapter 5)
> 2. **Hooks** (`useEffect`, `useContext`, `useMemo`, `useCallback`, Custom Hooks) bilkul aasaan bhasha me (Chapter 6)
> **Practicals:** Practical 5, 6, 7 & 8
> **Course Outcome (CO3):** Apply React hooks to manage component state and user interactions.

---

# Chapter 5: States & Events

---

## 5.1 Event Handling (Click, Type, Submit Pakadna)

**Ye kya hai?**
Jab user button dabaye (`onClick`), kuch type kare (`onChange`), ya form bheje (`onSubmit`), React ek function chala deta hai. *(React isse cross-browser consistent `SyntheticEvent` me wrap karke deta hai.)*

```jsx
function ClickDemo() {
  function sayHi() {
    alert("Hi!");
  }

  return (
    <div>
      {/* ✅ Sahi: sirf function ka naam do */}
      <button onClick={sayHi}>Say Hi</button>

      {/* ❌ Galat: sayHi() likhoge toh page khulte hi alert baj jayega! */}
      {/* <button onClick={sayHi()}>Say Hi</button> */}

      {/* ✅ Jab input value bhejni ho: arrow function use karo */}
      <button onClick={() => alert("Hello Rahul!")}>Greet Rahul</button>
    </div>
  );
}
```
- `e.preventDefault()` → Form submit par page ko reload hone se roko!
- `e.stopPropagation()` → Child click ko parent box tak jaane se roko!

---

## 5.2 Local State (`useState` — Component Ki Yaaddasht)

**Real-Life Example:**
Normal JS variable `let count = 0;` badalne par React **sota rehta hai** — screen update nahi hoti!
`useState` React ko jagata hai: *"Bhai data badal gaya, screen refresh kar!"*

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Score: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1 Add</button>
    </div>
  );
}
```

**Har Line Ka Matlab:**
- `useState(0)` → Shuru me memory value `0` rakho.
- `count` → Current value (abhi kitna score hai).
- `setCount` → Score badalne ka remote button!
- Button click → `setCount(1)` chalta hai → React `Counter` ko dubara chalata hai → screen par `Score: 1`!

---

## 5.3 State Batching & `prev => prev + 1` Trick

### 1. Batching (Fast Kaam!)
Agar ek click me aap 3 cheezein badlo (`setName`, `setAge`, `setDone`), toh React 3 baar screen refresh **nahi** karta — sabko ek saath jod ke **sirf 1 baar** update karta hai!

### 2. Sabse Common Bug (`+3` Karna Tha, Sirf `+1` Hua!)
```jsx
// ❌ GALAT: Teeno lines purani value (0) padhengi -> answer = 1!
function wrongAddThree() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}

// ✅ SAHI: `prev` hamesha sabse latest value deta hai -> answer = 3!
function rightAddThree() {
  setCount((prev) => prev + 1);
  setCount((prev) => prev + 1);
  setCount((prev) => prev + 1);
}
```
**Yaad Rakho:** Jab nayi value purani value par depend kare, toh hamesha **`(prev) => ...`** likho!

---

## 5.4 Re-render Kab Hota Hai? (3 Triggers)

React ek component ko dubara sirf tab chalata hai jab:
1. Uski khud ki **state** (`useState`) badle.
2. Uska **Parent** re-render ho.
3. Wo koi shared **Context** use kar raha ho aur wo Context badal jaye.

---

## 5.5 Derived State (Double State Mat Banao!)

**Real-Life Example:**
Agar aapke paas `price = 100` aur `qty = 3` pehle se hai, toh `total` ke liye **alag `useState` mat banao** — seedha `const total = price * qty;` calculate kar lo!

```jsx
// ✅ Simple, zero bug!
const [price, setPrice] = useState(100);
const [qty, setQty] = useState(3);
const total = price * qty; // Always accurate!
```

*(Best Practice: Sirf wahi cheez `useState` me rakho jo kisi aur cheez se calculate nahi ho sakti, aur state ko jitna chhota aur local ho sake rakho.)*

---

# Chapter 6: Hooks & Side Effects

---

## 6.1 Rules of Hooks (Bas 2 Pakke Niyam!)

Hooks (`useState`, `useEffect`, `useContext`...) ko use karne ke **2 strict rules**:
1. **Sirf TOP level par likho!** — `if`, `for`, ya nested function ke andar `useState()` / `useEffect()` **KABHI mat likho!**
2. **Sirf React Component (ya Custom Hook) me likho!** — Normal JS helper function me mat likho.

*(Kyun? Kyunki React hooks ko unke upar-se-neeche ke order se pehchanta hai!)*

---

## 6.2 Three Most Used Built-in Hooks
1. **`useState`** → Component ki apni memory (number, text, list).
2. **`useEffect`** → Bahar ki duniya se kaam (API data, timer, `document.title`).
3. **`useContext`** → Bina props pass kiye poori app me shared data padhna (Unit VI me aur clear hoga!).

---

## 6.3 `useEffect` (Side Effects, Dependency Array & Cleanup)

**Ye kya hai?**
Component ka asli kaam screen (JSX) dikhana hai. Uske alawa jo **extra bahari kaam** hota hai — jaise internet se data lana, ghadi (timer) chalana, ya browser tab title badalna — use **Side Effect** kehte hain, aur use **`useEffect`** ke andar likhte hain!

### Dependency Array (Teesra Hissa `[ ]`) — Kab Chalega?
| Code | Kab Chalta Hai? | Example |
| :--- | :--- | :--- |
| `useEffect(() => { ... })` | **Har ek render** ke baad (⚠️ danger: loop!) | Rarely use |
| `useEffect(() => { ... }, [])` | Sirf **1 baar** jab screen pehli baar khule | Starting API load, timer start |
| `useEffect(() => { ... }, [search])` | Start me + **jab-jab `search` badle** | Search text badalte hi naya data lao |

### Cleanup (`return () => ...`) — Purana Timer Band Karo!
**Real-Life Example:** Kamre se bahar jate waqt light/fan band karke jate ho na? Bilkul waise hi, jab component screen se hat jaye, toh chalu timer band karo warna memory waste hogi!

```jsx
import { useState, useEffect } from "react";

function Timer() {
  const [sec, setSec] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSec((prev) => prev + 1); // ✅ prev use kiya!
    }, 1000);

    // Cleanup function: component band hone par timer rok dega!
    return () => clearInterval(id);
  }, []);

  return <p>Seconds: {sec}</p>;
}
```

---

## 6.4 Speed Badhane Ke 3 Tools (`useMemo`, `useCallback`, `React.memo`)

**Real-Life Example:**
Agar teacher aapse 10 second tak `459 × 812` puchhe aur aap solve karke answer copy par likh lo — next time koi wahi sawaal poochhe toh dubara multiply nahi karoge, seedha copy se answer bol doge! Isi ko **Memoization** (answer yaad rakhna) kehte hain!

| Tool | Kya Yaad Rakhta Hai? | Real Use |
| :--- | :--- | :--- |
| **`useMemo`** | Kisi **heavy calculation ka answer** | 50,000 items filter/sort bar-bar na karna |
| **`useCallback`** | Kisi **function ka same reference** | Child ko bheja function bar-bar naya na bane |
| **`React.memo`** | Poore **child component ka output** | Parent badle par child ke props same hon, toh child skip! |

```jsx
import { useState, useMemo, useCallback, memo } from "react";

const SaveButton = memo(function SaveButton({ onSave }) {
  console.log("SaveButton rendered");
  return <button onClick={onSave}>Save</button>;
});

function Shop({ items }) {
  const [dark, setDark] = useState(false);

  // `dark` toggle par heavy filter dubara nahi chalega!
  const expensiveTotal = useMemo(() => {
    return items.reduce((sum, x) => sum + x.price, 0);
  }, [items]);

  // `onSave` same function reference rahega -> SaveButton dubara render nahi hoga!
  const handleSave = useCallback(() => {
    alert("Saved!");
  }, []);

  return (
    <div>
      <button onClick={() => setDark(!dark)}>Toggle Theme</button>
      <p>Total: {expensiveTotal}</p>
      <SaveButton onSave={handleSave} />
    </div>
  );
}
```
*(Tip: Har chhoti line par ye mat lagao — sirf jahan sach me app slow ho wahin use karo!)*

---

## 6.5 Custom Hooks (Apna Khud Ka Helper Hook!)

Agar 2–3 alag components me same `useState + useEffect` logic repeat ho raha hai, toh usse ek naye **`use...`** function me daal do:

```jsx
// Reusable Custom Hook! (Naam "use" se shuru hona zaroori hai)
function useCounter(start = 0) {
  const [count, setCount] = useState(start);
  const add = () => setCount((c) => c + 1);
  const reset = () => setCount(start);
  return { count, add, reset };
}

// Kisi bhi component me 1 line me use karo:
function PageA() {
  const { count, add, reset } = useCounter(10);
  return <button onClick={add}>Count: {count}</button>;
}
```
*(Note: Custom hook sirf **logic** share karta hai — `PageA` aur `PageB` ka apna alag `count` hoga!)*

---

## 6.6 3 Common Galtiyan (Pitfalls)
1. **`useEffect` me infinite loop:** Array `[ ]` bhool kar andar `setCount(count + 1)` likh dena!
2. **Stale Closure (purani value chipak jaana):** Timer ke andar `setSec(sec + 1)` likhna — hamesha `setSec(prev => prev + 1)` likho!
3. **`if` ke andar hook likhna:** `if (show) { useState(0); }` ❌ — hamesha top par rakho!

---

## Self-Test (Check Karo Kitna Samajh Aaya!)

1. **Q1:** `count` abhi `0` hai. Ek click me `setCount(count + 1)` do baar likha — final `count` kya hoga?
2. **Q2:** `useEffect(() => { ... }, [])` kitni baar chalega?
3. **Q3:** `useMemo` aur `useCallback` me 1-line farq kya hai?

<details>
<summary>Click karke Answer Dekho</summary>

1. **`1`!** Kyunki dono purani snapshot `0` padhti hain. `2` chahiye toh `setCount(prev => prev + 1)` use karo!
2. Sirf **1 baar** jab component pehli baar screen par aayega.
3. `useMemo` **answer/value** yaad rakhta hai; `useCallback` **function** yaad rakhta hai.

</details>

---

## Exam / Viva Quick Answers

1. **What is Automatic Batching?** — Grouping multiple `useState` calls inside an event/promise into one single re-render for performance.
2. **Rules of Hooks?** — (1) Call only at the top level (never in `if`/`for`). (2) Call only inside React components or custom hooks.
3. **Why use cleanup in `useEffect`?** — To stop timers/event listeners/requests when a component unmounts, preventing memory leaks.
4. **Difference between `useMemo` and `useCallback`?** — `useMemo` caches a computed value; `useCallback` caches a function reference.
