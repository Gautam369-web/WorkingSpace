# Unit VI: Global State, Debug & Deploy (Visual Notes)

> **CO6** • **Practical:** P14

```mermaid
flowchart LR
  S["Global Store (Context / Zustand / RTK)"] --> N["Navbar Badge"]
  S --> D["Cart Drawer"]
  S --> C["Checkout Total"]
```

---

## Part A: Global State Management

### 1. Prop Drilling (The Problem)
- **EN:** Passing props through middle components that don't use them.
- **Hinglish:** `App → Layout → Header → Avatar` — beech wale bina kaam ke data dho rahe hain!

### 2. Three Solutions Compared

| Tool | Analogy | Provider? | Best For |
| :--- | :--- | :---: | :--- |
| **Context API** | Built-in Wi-Fi | Yes | Slow data: Theme, Language, Auth User |
| **Redux Toolkit (RTK)** | Strict Bank Locker | Yes | Big teams, complex flows, DevTools time-travel |
| **Zustand** | 5-line Mini Store | **No!** | Fast/simple shared client state (Cart, UI) |

### 3. Context API (Built-In)
```jsx
const Ctx = createContext(null);
// Wrap: <Ctx.Provider value={{ theme, toggle }}>{children}</Ctx.Provider>
// Read: const { theme } = useContext(Ctx);
```
*(Caveat: When Context value changes, ALL consumers re-render!)*

### 4. Redux Toolkit Data Flow (`@reduxjs/toolkit` + `react-redux`)
```mermaid
flowchart LR
  UI["Button"] -- "dispatch(addItem)" --> ST["Store (Slice Reducer)"]
  ST -- "useSelector(s => s.cart)" --> UI
```
```js
const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: { addItem: (state, action) => { state.items.push(action.payload); } }, // Immer makes it immutable!
});
// Async API calls: createAsyncThunk -> pending / fulfilled / rejected
```

### 5. Zustand (`npm install zustand`)
```js
const useCart = create((set) => ({
  count: 0,
  add: () => set((s) => ({ count: s.count + 1 })),
}));
const count = useCart((s) => s.count); // re-renders ONLY when count changes!
```

### 6. Which State Tool Should I Pick?

| Data Type | Best Tool |
| :--- | :--- |
| Single component UI (input, modal) | `useState` |
| Slow app-wide (theme, user, lang) | **Context API** |
| Fast shared client data (cart, player) | **Zustand** *(easy)* / **RTK** *(big team)* |
| Backend API / DB data | **React Query** |

---

## Part B: Debugging & Production Deployment

### 1. Debugging & React DevTools Profiler
- **`<StrictMode>`:** Dev double-check catches effect bugs early.
- **Breakpoints (`Sources` tab):** Pause code & inspect live variables (better than `console.log` spam!).
- **React DevTools Extension:**
  - **Components tab:** Inspect/edit live component tree, `props`, `state`.
  - **Profiler tab:** Flamegraph showing slow components + *"Why did this render?"*.

### 2. Top Performance Fixes
Inline callbacks/objects (`useCallback`/`useMemo`) • Missing list `key` • Giant bundles (`React.lazy()`) • Giant Context (split or use Zustand selectors!).

### 3. Production Build (`npm run build`)
```bash
npm run lint     # catch bugs
npm run build    # minify + tree-shake (remove unused code) + hash -> dist/
npm run preview  # test production dist/ locally
```

### 4. Environment Variables (`.env.local` — `VITE_` Rule!)
```env
VITE_API_URL=https://api.example.com   # read via import.meta.env.VITE_API_URL
```
- **DANGER:** React Vite runs **in the user's browser** — NEVER put DB passwords or secret keys in `VITE_`!

### 5. Deployment Workflow & SPA 404 Fix
```mermaid
flowchart LR
  G["GitHub Push"] --> B["Vercel / Netlify Build"]
  B --> CDN["Live Global Link (dist/)"]
```
- **Refresh `/courses/42` gives 404?** Add SPA fallback rewrite (`/* -> /index.html 200`):
  - **Vercel (`vercel.json`):** `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
  - **Netlify (`public/_redirects`):** `/* /index.html 200`
- **Production Checklist:** Error Boundary • No `console.log` spam • HTTPS • CI lint/build checks.

---

## Common Traps (1 Glance)

| Mistake | Fix |
| :--- | :--- |
| Using `process.env.REACT_APP_*` in Vite | Use `import.meta.env.VITE_*` |
| Putting secret keys in `VITE_` | Secrets stay on backend server ONLY! |
| Refreshing nested route returns 404 | Add `/* -> /index.html 200` rewrite |
| High-frequency state inside 1 Context | Use Zustand selector or split Context |

## Quick Viva Check

| Question | Short Answer |
| :--- | :--- |
| Why RTK allows `state.items.push()`? | Uses **Immer** internally to produce a safe immutable copy. |
| Zustand vs Context? | Zustand needs no Provider & uses selectors to prevent extra re-renders. |
| DevTools Profiler shows? | Render timings and why each component re-rendered. |
| Why no secrets in `VITE_`? | Vite embeds them publicly into the browser JS bundle. |
