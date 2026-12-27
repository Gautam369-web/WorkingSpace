# Unit III: States, Events & Hooks and Side Effects

> **Course Outcome (CO3):** Apply React hooks to manage component state and user interactions.
> **Syllabus Coverage:**
> - **Chapter 5 — States and Events:** Event Handling, `useState`, State Update Behavior & Batching, Re-render Triggers, Derived State, State Management Best Practices
> - **Chapter 6 — Hooks and Side Effects:** `useState`, `useEffect`, `useContext`, Dependency Array & Effect Cleanup, `useCallback`, `useMemo`, `React.memo`, Custom Hooks, Rules of Hooks, Common Pitfalls & Anti-patterns
> - **Practicals Covered:** Practical 5, Practical 6, Practical 7 & Practical 8

---

# Chapter 5: States and Events

## 5.1 Event Handling Mechanisms in React

### Simple English
React handles user actions (`click`, `change`, `submit`, `keydown`) using **camelCase** props (`onClick`, `onChange`) passing a **function reference**, NOT a string or immediate call! Under the hood, React wraps browser events in a **`SyntheticEvent`** for consistent cross-browser behavior.

### 3 Common Event Traps (Hinglish Me Dekho!)
```jsx
// 1. WRONG: Function turant call ho jayega render ke time!
<button onClick={handleClick()}>Click</button>

// 2. RIGHT: Function reference pass karo!
<button onClick={handleClick}>Click</button>

// 3. RIGHT (with arguments): Arrow function me wrap karo!
<button onClick={() => handleDelete(item.id)}>Delete</button>
```
- **`e.preventDefault()`:** Form submit par page reload rokne ke liye.
- **`e.stopPropagation()`:** Child click event ko parent container tak bubble hone se rokne ke liye.

---

## 5.2 Local State Management (`useState`)

Normal JS variables (`let count = 0`) change hone par React screen update nahi karta! Jab component ko koi value yaad rakhni ho aur change hone par UI update karna ho, tab **`useState`** use karte hain:

```jsx
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0); // [currentValue, updaterFunction]

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

---

## 5.3 State Update Behavior, Batching & Functional Updater

### 1. State Updates Are Asynchronous (Scheduled, Not Instant!)
Agar aap `setCount(count + 1)` likh kar turant next line par `console.log(count)` karenge, toh aapko **purani value** dikhegi! Kyunki React `setCount` ko current render ke baad apply karne ke liye queue karta hai (**Snapshot rule**).

### 2. Automatic Batching (React 18 / 19)
Agar ek button click me aap 3 states update karein:
```jsx
function handleLogin() {
  setUser("Riya");
  setLoading(false);
  setError(null);
  // React teeno ko ek saath batch karke SIRF 1 RE-RENDER karega! (Super fast!)
}
```

### 3. Functional Updater (`prev => prev + 1`) — MUST KNOW!
Dekho kya hota hai agar aap ek click me 3 baar `+1` karein:
```jsx
// BUGGY: Teeno lines same snapshot `count` (0) padhengi -> final value = 1!
function wrongTripleAdd() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}

// CORRECT: Functional updater hamesha latest queued value (`prev`) deta hai -> final = 3!
function rightTripleAdd() {
  setCount((prev) => prev + 1);
  setCount((prev) => prev + 1);
  setCount((prev) => prev + 1);
}
```

---

## 5.4 Re-render Triggers & Optimization Awareness

A React component re-renders **only** when:
1. Its own **state** changes (`useState` / `useReducer` setter with a new value).
2. Its **parent component** re-renders (even if props didn't change, by default children also re-render!).
3. A **Context** value it consumes via `useContext` changes.

---

## 5.5 Derived State (Don't Duplicate State!)

### Hinglish Golden Rule: Jo Value Existing State se Calculate Ho Sakti Hai, Uske Liye Alag `useState` MAT Banao!

```jsx
// ANTI-PATTERN (Bad!): Redundant state + extra render!
const [items, setItems] = useState([100, 200]);
const [total, setTotal] = useState(300); // Sync bug risk!

// BEST PRACTICE (Derived State): Render ke time seedha calculate karo!
const [items, setItems] = useState([100, 200]);
const total = items.reduce((sum, p) => sum + p, 0); // Always 100% in sync!
```

### State Management Best Practices
- **Minimal State:** Sirf wahi store karo jo calculate nahi ho sakta.
- **Keep State Local First:** Har cheez global mat banao — jis component ko zaroorat hai wahin rakho (or lift to nearest common parent).
- **Group Related State:** `loading` & `error` ya `x` & `y` coordinates ko saath me manage kar sakte ho, par unrelated states alag rakho.

---

# Chapter 6: Hooks and Side Effects

## 6.1 What Are Hooks & Rules of Hooks?

**Hooks** (`use...` functions) React 16.8+ me aaye taaki functional components state, lifecycle side effects, aur context use kar sakein bina class components likhe.

### Two Strict Rules of Hooks (Exam Favorite!)
1. **Only Call Hooks at the Top Level:** Kabhi `if`, `for`, ya nested functions ke andar `useState` / `useEffect` mat likho! *(React hooks ko unke call order se pehchanta hai!)*
2. **Only Call Hooks from React Functions:** Sirf React functional components ya Custom Hooks (`useSomething`) ke andar call karo, normal JS helper functions me nahi.

---

## 6.2 Built-In Core Hooks Overview

1. **`useState(initial)`:** Component ki local memory.
2. **`useEffect(fn, deps)`:** Bahari duniya se baat karna (API calls, timers, DOM events, `localStorage`).
3. **`useContext(MyContext)`:** Bina har level par props pass kiye (prop drilling) parent ka shared data directly padhna (Unit VI me detail me!).

---

## 6.3 Managing Side Effects with `useEffect`

### What is a Side Effect?
Component ka main kaam JSX return karna hai. Iske alawa jo bhi bahar ka kaam ho — **data fetch karna, `setInterval`/`setTimeout` lagana, `document.title` badalna, `window.addEventListener` lagana** — wo **Side Effect** hai!

### Dependency Array Semantics (3 Cases — Bahut Important!)

| Syntax | Kab Chalta Hai? (Hinglish) | Use Case |
| :--- | :--- | :--- |
| `useEffect(() => { ... })` *(No array)* | **Har ek render** ke baad | Rarely used (can cause infinite loops!) |
| `useEffect(() => { ... }, [])` *(Empty array)* | Sirf **1 baar component mount** hone par | Initial data load, window listener setup |
| `useEffect(() => { ... }, [userId])` | Mount par + **jab-jab `userId` badle** | `userId` change hone par naya profile fetch karna |

### Effect Cleanup (`return () => ...`) — Memory Leaks Roko!
Agar aapne `setInterval` ya `addEventListener` lagaya aur user page chhod kar chala gaya (component **unmount** ho gaya), toh timer background me chalta rahega! Isliye `useEffect` ke andar se ek **cleanup function** return karte hain:

```jsx
import { useState, useEffect } from "react";

export default function LiveClock() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timerId = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    // Cleanup function: unmount hone par (ya effect re-run se pehle) chalta hai!
    return () => {
      clearInterval(timerId);
    };
  }, []);

  return <p>Active for {seconds}s</p>;
}
```

---

## 6.4 Performance Optimization (`useMemo`, `useCallback`, `React.memo`)

### Hinglish Analogy: Memoization = Result Yaad Rakhna!
Agar ek heavy calculation (e.g., 50,000 items sort/filter karna) har chhote button click par dubara chal raha hai, toh app hang lagti hai! **Memoization** purana result cache me yaad rakhta hai jab tak inputs na badlein:

| Tool | Kya Cache Karta Hai? | Kab Use Karein? |
| :--- | :--- | :--- |
| **`useMemo(() => value, [deps])`** | **Calculated Value / Result** | Expensive filtering/sorting jo har render par nahi chalni chahiye |
| **`useCallback(fn, [deps])`** | **Function Reference** | Jab child component `React.memo` me wrapped ho aur aap usse callback prop pass kar rahe ho |
| **`React.memo(Component)`** | **Component Render Output** | Jab parent baar-baar re-render ho par heavy child ke props same rahein |

```jsx
import { useState, useMemo, useCallback, memo } from "react";

// 1. React.memo: Jab tak props (`onSelect`) na badlein, Child re-render nahi hoga!
const HeavyButton = memo(function HeavyButton({ onSelect }) {
  console.log("HeavyButton rendered!");
  return <button onClick={onSelect}>Select Item</button>;
});

export default function Store({ products }) {
  const [theme, setTheme] = useState("light");
  const [query, setQuery] = useState("");

  // 2. useMemo: Theme change hone par expensive filter dubara nahi chalega!
  const filtered = useMemo(() => {
    return products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
  }, [products, query]);

  // 3. useCallback: Same function reference maintain rehti hai!
  const handleSelect = useCallback(() => {
    console.log("Selected!");
  }, []);

  return (
    <div>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>Theme: {theme}</button>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <HeavyButton onSelect={handleSelect} />
      <p>Found: {filtered.length}</p>
    </div>
  );
}
```
> **Warning (Premature Optimization):** Har chhoti line par `useMemo`/`useCallback` mat lagao! Simple math (`a + b`) ke liye memoization khud zyada memory aur comparison cost leta hai. Sirf measurably slow renders par lagao!

---

## 6.5 Custom Hooks (Reusable Stateful Logic)

Jab 2–3 components me **same hook logic** (jaise `localStorage` sync, `debounce`, ya `windowWidth`) repeat ho raha ho, toh ek apna **`use...`** function bana lo!

```jsx
// src/hooks/useLocalStorage.js
import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// Kisi bhi component me 1 line me reuse karo:
// const [darkMode, setDarkMode] = useLocalStorage("dark-mode", false);
```
*(Remember: Custom hooks share **logic**, NOT state — har component ko apni independent state milti hai!)*

---

## 6.6 Common Pitfalls & Anti-Patterns

1. **Infinite Loop in `useEffect`:**
   ```jsx
   // CRASH! Har render me state update -> phir render -> phir effect -> infinite loop!
   useEffect(() => {
     setCount(count + 1);
   }); // Missing dependency array!
   ```
2. **Stale Closure *(purani value chipak jaana)*:** `setInterval` ke andar `setCount(count + 1)` with `[]` dependency hamesha `count = 0` ko yaad rakhta hai! Always use `setCount(prev => prev + 1)`.
3. **Putting `useEffect` for Derived State:** Don't use `useEffect` just to compute `fullName = first + " " + last` — calculate directly during render!
4. **Conditional Hook Calls:** `if (loggedIn) { useEffect(...); }` breaks React's internal hook order! Put the `if` **inside** the `useEffect` instead.

---

## Self-Test Exercises (With Answer Key)

1. **Q1:** Clicking a button calls `setScore(score + 1)` twice in a row (starting from `0`). What will `score` become?
2. **Q2:** Why should `clearInterval(id)` be returned inside `useEffect`?
3. **Q3:** You wrapped `<Child onClick={handleClick} />` in `React.memo`, but `<Child>` still re-renders every time Parent updates unrelated state. Why?
4. **Q4:** What is wrong with `if (user) { const [age, setAge] = useState(20); }`?

<details>
<summary>Click to Reveal Answer Key</summary>

1. **`1`** (not `2`), because both calls read the same current snapshot `0 + 1`. Use `setScore(prev => prev + 1)` twice to get `2`!
2. To **clean up** the timer when the component unmounts or before the effect re-runs, preventing memory leaks and updates on unmounted components.
3. Because without `useCallback`, `handleClick` is recreated as a **brand-new function reference** on every parent render, so `React.memo` sees `oldProps.onClick !== newProps.onClick` and re-renders `<Child>`.
4. It violates the **Rules of Hooks** ("Only call hooks at the top level"). Calling hooks conditionally shifts React's internal hook array order and crashes!

</details>

---

## Exam / Viva Quick Question Bank

1. **Q: Explain React State Batching.**
   - **Ans:** Automatic batching groups multiple `useState` updates triggered inside an event handler, promise, or timeout into a single re-render pass for better performance.
2. **Q: Differentiate between `useMemo` and `useCallback`.**
   - **Ans:** `useMemo` caches the **return value** of an expensive computation (`useMemo(() => compute(), [deps])`), whereas `useCallback` caches the **function reference** itself (`useCallback(fn, [deps])`).
3. **Q: What are the Rules of Hooks?**
   - **Ans:** (1) Call hooks only at the top level of a component/custom hook (never inside loops, conditions, or nested functions). (2) Call hooks only inside React functional components or custom hooks.
4. **Q: What is a Stale Closure in `useEffect` and how do you fix it?**
   - **Ans:** When an effect or timer captures an outdated variable value from an earlier render because it isn't listed in the dependency array. Fix it by adding the missing dependency or using the functional state updater `setState(prev => ...)`.
