# Unit III: States, Events & Hooks (Visual Notes)

> **CO3** • **Practicals:** P5, P6, P7 & P8

```mermaid
flowchart LR
  E["Click / Event"] --> S["useState Update"]
  S --> R["Re-render UI"]
  R --> EF["useEffect (API / Timer)"]
  EF -- "Unmount" --> CL["Cleanup ()"]
```

---

## Part A: States & Events

### 1. Event Handling (`SyntheticEvent`)
- **EN:** Pass a **function reference** to camelCase props (`onClick`, `onChange`, `onSubmit`).
- **Hinglish:** Brackets `()` mat lagao warna page khulte hi chal jayega!
```jsx
<button onClick={save}>Save</button>          // OK
<button onClick={() => del(id)}>Del</button>  // OK (with arg)
// e.preventDefault() stops form reload | e.stopPropagation() stops bubbling
```

### 2. `useState` & Batching & `prev =>`
- **EN:** `useState` stores reactive memory. Multiple updates in 1 event batch into **1 re-render**.
- **Hinglish:** Normal `let` se screen nahi badalti! `useState` badla → React jaag gaya!
```jsx
const [count, setCount] = useState(0);
// WRONG (gives +1): setCount(count + 1); setCount(count + 1);
// RIGHT (gives +2):
setCount((prev) => prev + 1);
setCount((prev) => prev + 1);
```

### 3. Re-render Triggers & Derived State
- **3 Triggers:** Own `state` changed • Parent re-rendered • Used `Context` changed.
- **Derived State:** Don't duplicate state you can calculate!
```jsx
const total = price * qty; // OK — no extra useState(total) needed!
```

---

## Part B: Hooks & Side Effects

### 1. Core Built-In Hooks

| Hook | Job (EN) | Hinglish |
| :--- | :--- | :--- |
| **`useState`** | Local component memory | Box ki apni yaaddasht |
| **`useEffect`** | Sync with outside world | API, timer, `document.title` |
| **`useContext`** | Read shared ancestor data | Wi-Fi se global data padho |

### 2. `useEffect` Dependency Array & Cleanup

| Syntax | When It Runs | Example |
| :--- | :--- | :--- |
| `useEffect(fn)` *(no array)* | After **every** render (loop risk!) | Avoid |
| `useEffect(fn, [])` | **Once** on mount | Start timer / load once |
| `useEffect(fn, [id])` | Mount + whenever **`id`** changes | Re-fetch user profile |

```jsx
useEffect(() => {
  const id = setInterval(() => setSec((s) => s + 1), 1000);
  return () => clearInterval(id); // Cleanup stops leak on unmount!
}, []);
```

### 3. Performance Hooks (Memoization = Yaad Rakhna!)

| Tool | What It Caches | Use When |
| :--- | :--- | :--- |
| **`useMemo`** | **Result value** | Heavy filter/sort of huge list |
| **`useCallback`** | **Function reference** | Passing callback to `React.memo` child |
| **`React.memo`** | **Rendered component** | Heavy child with unchanged props |

```jsx
const total = useMemo(() => heavySum(items), [items]);
const onSave = useCallback(() => save(), []);
const Child = React.memo(({ onSave }) => <button onClick={onSave}>Save</button>);
```
*(Don't overuse on tiny math — only optimize measurably slow UI!)*

### 4. Custom Hooks (Reuse Logic)
- **EN:** Extract repeated hook logic into a `use...` function. Shares **logic**, NOT state.
- **Hinglish:** Copy-paste se bachne ke liye apna `useSomething()` bana lo!
```js
function useToggle(init = false) {
  const [on, setOn] = useState(init);
  return [on, () => setOn((v) => !v)];
}
```

### 5. Rules of Hooks (STRICT!)
1. **Top level only** — NEVER inside `if`, `for`, or nested functions.
2. **React functions only** — Components or Custom Hooks.

---

## Common Traps (1 Glance)

| Mistake | Fix |
| :--- | :--- |
| `useEffect(() => setCount(count + 1))` | Infinite loop! Add deps / trigger on event |
| Stale closure in `setInterval` (`count + 1`) | Use `setCount((prev) => prev + 1)` |
| `if (ok) { useState(0); }` | Move `if` inside effect/handler, keep hook on top |
| `useEffect` just for `fullName = a + b` | Compute directly during render |

## Quick Viva Check

| Question | Short Answer |
| :--- | :--- |
| Automatic batching? | Combining multiple `setState` calls into 1 single re-render. |
| `useMemo` vs `useCallback`? | `useMemo` caches a value; `useCallback` caches a function. |
| Why cleanup function? | Clears timers/listeners on unmount to prevent memory leaks. |
| Custom hooks share state? | No! Only logic; each component gets its own independent state. |
