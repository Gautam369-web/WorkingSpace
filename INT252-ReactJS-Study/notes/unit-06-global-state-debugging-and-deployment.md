# Unit VI: Global State Management, Debugging & Production Deployment

> **Course Outcome (CO6):** Use shared state management techniques in React applications.
> **Syllabus Coverage:**
> - **Chapter 11 — Global State Management:** State Sharing Challenges (Prop Drilling), Context API, Redux Toolkit (RTK), Slices & Data Flow, Actions & Selectors, Async Logic (`createAsyncThunk`), Zustand, Local vs Global vs Server State, Choosing the Right Solution
> - **Chapter 12 — Application Debugging and Production Deployment:** Debugging React Apps, React DevTools & Profiler, Identifying Performance Issues, Build Optimization, Environment Variables (`VITE_`), Deployment Workflow & Platforms, Production Best Practices
> - **Practicals Covered:** Practical 14

---

# Chapter 11: Global State Management

## 11.1 State Sharing Challenges (The "Prop Drilling" Problem)

Jab user login status ya shopping cart 10 alag-alag components (`Navbar`, `Sidebar`, `Profile`, `CheckoutButton`) ko chahiye ho, aur aap props ko parent → child → grandchild → great-grandchild pass karte jao jabki beech wale components ko us data ki zaroorat hi nahi hai — isi messy problem ko **Prop Drilling** kehte hain!

```text
<App user={user}>
  └── <Layout user={user}>           (Doesn't even use `user`!)
        └── <Header user={user}>     (Doesn't even use `user`!)
              └── <UserAvatar user={user} />  (Finally uses it!)
```

---

## 11.2 Context API for Global State Management

### Simple English
**React Context API** is built directly into React (`createContext`, `Provider`, `useContext`). It lets a parent component broadcast data to any deeply nested child without passing props manually through every middle layer!

### Hinglish Analogy: Wi-Fi Router!
Wire (`props`) har kamre me kheenchne ke bajay ek **Wi-Fi Router (`Provider`)** laga do — jis device (`Component`) ko signal chahiye, wo seedha `useContext()` se connect ho jata hai!

### Clean Context API Pattern (`ThemeContext.jsx`)
```jsx
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook for clean usage + helpful error check!
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
```
> **Context Performance Caveat:** Jab `ThemeContext` ki `value` badalti hai, toh **saare components** jo `useTheme()` call karte hain re-render hote hain! Isliye Context **slow-changing global data** (Theme, Language, Auth User) ke liye best hai — har millisecond badalne wale high-frequency state (jaise typing/mouse position/huge cart) ke liye **Zustand** ya **Redux Toolkit** better hai!

---

## 11.3 Redux Toolkit (RTK) Fundamentals

Purana Redux bahut verbose tha (alag action types, action creators, switch-case reducers). **Redux Toolkit (RTK)** official modern Redux hai — clean, concise, aur **Immer** library ke saath aata hai (jisse aap `state.value += 1` jaisa simple syntax likhte ho aur RTK under the hood safe immutable update kar deta hai!).

### Redux Data Flow (One-Way Cycle)
```text
UI Button Click ──► dispatch(increment()) ──► Store runs Slice Reducer
                                                    │
UI Re-renders ◄── useSelector(state => state.count) ◄┘ (Updated State!)
```

### Slice + Store Setup (`@reduxjs/toolkit` + `react-redux`)
```js
// src/store/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addItem: (state, action) => {
      // Immer lets us write push() safely — it turns this into an immutable update!
      state.items.push(action.payload);
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
  },
});

export const { addItem, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
```

```js
// src/store/store.js
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

export const store = configureStore({
  reducer: { cart: cartReducer },
});
```

```jsx
// Usage in Component:
import { useSelector, useDispatch } from "react-redux";
import { addItem } from "../store/cartSlice";

function CartBadge() {
  const items = useSelector((state) => state.cart.items); // Subscribe ONLY to items!
  const dispatch = useDispatch();

  return (
    <button onClick={() => dispatch(addItem({ id: 1, name: "Book" }))}>
      Cart ({items.length})
    </button>
  );
}
```

### Async Logic Overview (`createAsyncThunk`)
Jab Redux me API call karni ho, toh `createAsyncThunk` automatically 3 lifecycle actions generate karta hai: **`pending`**, **`fulfilled`**, aur **`rejected`**, jinhe slice ke `extraReducers` me handle karte hain:
```js
export const fetchCourses = createAsyncThunk("courses/fetch", async () => {
  const res = await fetch("/api/courses");
  return res.json();
});
```

---

## 11.4 Lightweight Global State with Zustand

### Simple English + Hinglish
**Zustand** (German for "State") ek ultra-lightweight, zero-boilerplate global state library hai! Best part? Isme **na `<Provider>` wrap karna padta hai**, na reducers/dispatch ka jhanjhat — sirf ek custom hook store banao aur kahin bhi call karo!

```bash
npm install zustand
```

```js
// src/store/useCartStore.js
import { create } from "zustand";

export const useCartStore = create((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  clearCart: () => set({ items: [] }),
}));
```

```jsx
// Any Component (No Provider wrapper needed! Selector prevents extra re-renders!)
function NavbarCart() {
  const count = useCartStore((state) => state.items.length);
  return <span>Cart: {count}</span>;
}
```

---

## 11.5 Local State vs Global State vs Server State (Decision Guide!)

| Type of State | Examples | Best Tool |
| :--- | :--- | :--- |
| **Local UI State** | Input text, modal open/close, active tab | **`useState` / `useReducer`** |
| **Shared Slow Global State** | Theme (dark/light), Language (`en`/`hi`), Logged-in User | **Context API** |
| **Complex / High-Frequency Client Global State** | Multi-tab shopping cart, audio player, complex workflows | **Zustand** *(simple/fast)* or **Redux Toolkit** *(large enterprise teams)* |
| **Remote Server / API Data** | Courses list from DB, user orders, search results | **React Query (TanStack Query)** |

---

# Chapter 12: Debugging & Production Deployment

## 12.1 Debugging React Applications

1. **`<StrictMode>` Double-Check:** Dev mode me React intentionally components ko 2 baar render karta hai taaki aap side-effect bugs pakad sakein.
2. **Breakpoints Over Console Spam:** Browser DevTools → **Sources** tab me line number par click karke breakpoint lagao aur `debugger;` statement use karo live variables inspect karne ke liye!

---

## 12.2 React Developer Tools & Profiler Usage

Browser extension **React Developer Tools** 2 powerful tabs add karta hai:
1. **Components Tab:**
   - Poora React component tree dikhata hai (`<App> → <Dashboard> → <Card>`).
   - Live `props`, `state`, aur `hooks` values dekh aur edit kar sakte ho!
2. **Profiler Tab (Performance Detective!):**
   - Record button dabao → app me click/type karo → Stop!
   - **Flamegraph / Ranked Chart:** Dikhata hai kaunsa component sabse zyada milliseconds le raha hai aur **"Why did this render?"** *(e.g. "Parent rendered" ya "Props changed")*.

---

## 12.3 Identifying Rendering & Performance Issues

Common causes of slow React apps & their fixes:
1. **Unnecessary Child Re-renders:** Inline objects `style={{ color: "red" }}` or inline callbacks `onClick={() => ...}` passed to `React.memo` children create brand-new references on every render! Fix with `useCallback` / `useMemo` or moving constant objects outside the component.
2. **Missing/Index `key` in Lists:** Slows reconciliation and corrupts input state on sorting/filtering.
3. **Huge JS Bundles:** Heavy chart/PDF libraries imported eagerly instead of `React.lazy()` + `Suspense`.
4. **Context Re-render Storms:** Putting fast-changing + slow-changing state in one giant Context object (split into separate Contexts or switch to Zustand selectors!).

---

## 12.4 Build Optimization & Production Readiness

Development server (`npm run dev`) unminified code serve karta hai aur StrictMode double-renders chalata hai. Production ready hone ke liye:

```bash
npm run lint     # Code quality & bug check
npm run build    # Creates optimized, minified static bundle inside dist/
npm run preview  # Locally test the exact production `dist/` build!
```

### What Vite Production Build (`npm run build`) Does Automatically
1. **Minification & Compression:** Whitespace hata kar variables short karta hai (`dist/assets/*.js`).
2. **Tree-Shaking:** Unused functions/exports ko final bundle se remove karta hai *(unused code ko ped se hila ke gira dena!)*.
3. **Content Hashing:** File names me hash lagata hai (`index-a4f9c2.js`) taaki browsers aggressively cache kar sakein aur update aate hi naya file le lein!

---

## 12.5 Environment Variables in Vite (`VITE_` Prefix!)

React (Vite) builds run **100% in the user's browser!**
- `.env` / `.env.local` me variables define karo.
- Browser code (`import.meta.env`) me sirf wahi variables expose hote hain jo **`VITE_`** se shuru hote hain!
- **CRITICAL SECURITY WARNING:** Kabhi bhi secret database password ya private API secret key ko Vite React frontend me mat rakho — kyunki frontend build ka saara code browser me user dekh sakta hai! Secrets hamesha backend server par rakho.

```env
# .env.local (Never commit secrets to Git!)
VITE_API_BASE_URL=https://api.example.com
VITE_APP_NAME=INT252 Study App
```

```js
// Read in React component:
const apiUrl = import.meta.env.VITE_API_BASE_URL;
```

---

## 12.6 Deployment Workflow, Platforms & Best Practices

### Important SPA Routing Trap on Static Hosts!
Jab aap React Router SPA ko deploy karte ho aur user browser me seedha `https://mysite.com/courses/42` khol ke Refresh (`F5`) dabata hai, toh server `/courses/42` file dhoondhta hai aur **404 Error** de deta hai!
**Fix (SPA Fallback Rewrite Rule):** Hosting platform ko bolo ki har unknown path par `index.html` serve kare (`200 OK`), taaki React Router URL padh ke sahi component dikha sake!
- **Vercel (`vercel.json`):** `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
- **Netlify (`public/_redirects`):** `/* /index.html 200`

### Popular Deployment Platforms for React (Vite)
- **Vercel / Netlify / Cloudflare Pages:** Connect GitHub repo → auto-runs `npm run build` → deploys `dist/` to global CDN with automatic HTTPS & Preview URLs on every pull request!
- **GitHub Pages / AWS S3 + CloudFront:** Free/ultra-cheap static hosting for `dist/`.

### Production Best Practices Checklist
- Wrap app in a React **Error Boundary** so runtime errors show a friendly fallback instead of a white screen.
- Remove noisy `console.log()` debug statements before shipping.
- Enforce HTTPS, keep dependencies updated, and enable automated CI checks (`npm run lint && npm run build`) on GitHub Actions!

---

## Common Mistakes & Debugging Traps

1. **Using Context for high-frequency state updates:** Every consumer re-renders; use Zustand selectors or local state instead.
2. **Reading `.env` with `process.env.REACT_APP_...` in Vite:** That was old Create React App! Vite uses **`import.meta.env.VITE_...`**.
3. **Putting secret keys in `VITE_` variables:** Anything starting with `VITE_` is visible in browser DevTools (`Sources` / network JS)!
4. **Forgetting SPA rewrite (`/* -> /index.html`):** Causes `404` when refreshing nested React Router URLs in production!

---

## Self-Test Exercises (With Answer Key)

1. **Q1:** Explain Prop Drilling and list 2 ways to avoid it.
2. **Q2:** How does Zustand avoid the `<Provider>` wrapper and reduce unnecessary re-renders compared to Context API?
3. **Q3:** In Vite, why does `import.meta.env.API_KEY` return `undefined` in your React component?
4. **Q4:** After deploying a React Router app, refreshing `/dashboard/settings` gives a 404 from the host server. Why, and how do you fix it?

<details>
<summary>Click to Reveal Answer Key</summary>

1. Passing props through multiple intermediate components that don't use them just to reach a deeply nested child. Avoid via **Context API** (or **Component Composition** / **Zustand** / **Redux Toolkit**).
2. Zustand stores live outside the React component tree (using `useSyncExternalStore`), so no `<Provider>` is needed, and components subscribe via **selectors** (`useStore(s => s.count)`), re-rendering only when that exact slice changes!
3. Vite only exposes environment variables prefixed with **`VITE_`** (`VITE_API_KEY`) to client browser code to avoid accidentally leaking server env variables.
4. Because `dist/` only contains one `index.html`, the static server looks for a physical `/dashboard/settings/index.html` file and fails. Fix by adding an **SPA fallback rewrite** routing `/*` to `/index.html` (e.g., `vercel.json` or Netlify `_redirects`).

</details>

---

## Exam / Viva Quick Question Bank

1. **Q: Compare Context API, Redux Toolkit, and Zustand.**
   - **Ans:** Context API is built into React and great for slow-changing global values (theme/auth) without external dependencies. Zustand is a tiny, zero-boilerplate store using selectors with no Provider needed, ideal for medium/fast client state. Redux Toolkit offers strict predictable architecture, DevTools time-travel debugging, and middleware (`createAsyncThunk`) suited for large complex teams.
2. **Q: How does Redux Toolkit allow "mutating" syntax like `state.items.push(x)` inside reducers?**
   - **Ans:** RTK uses **Immer** internally, which tracks mutations on a draft proxy and automatically produces a brand-new immutable state object safely.
3. **Q: What does the React Developer Tools Profiler show?**
   - **Ans:** It records component commit timings (Flamegraph/Ranked charts) and explains why each component rendered, helping identify slow or unnecessary re-renders.
4. **Q: Why should API secret keys NEVER be stored in Vite React `.env` files (`VITE_`)?**
   - **Ans:** Because a React SPA executes completely in the user's browser; Vite inlines `VITE_` variables directly into the public JavaScript bundle where anyone can inspect them.
