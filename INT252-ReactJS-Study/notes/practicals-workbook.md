# INT252 Practicals Workbook (14 Labs — Quick Visual Guide)

> Har practical ka **Goal + Key Command/Code + Check + 1-Line Viva**!

| # | Goal (EN + Hinglish) | Key Code / Command | Quick Viva Answer |
| :--- | :--- | :--- | :--- |
| **P1** | ES6+ immutable utility functions *(bina mutate kiye)* | `[...arr, x]`, `.filter()`, `.reduce()`, `{ name }` | Spread makes a new reference so React detects changes (`===`). |
| **P2** | Vite React setup + JSX render | `npm create vite@latest my-app -- --template react` | `createRoot(#root)` mounts React tree into `index.html`. |
| **P3** | Reusable components (`props`, `children`, conditional) | `function Card({ title, children })` • `n > 0 && <Badge />` | `{0 && <UI />}` prints `0`; use `n > 0 && <UI />`. |
| **P4** | Responsive Tailwind CSS UI | `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3` | Mobile-first: `md:` applies at `768px+`. |
| **P5** | Events + `useState` + re-render batching | `setCount((p) => p + 1)` | Multiple updates batch into 1 render; use `prev =>` safely. |
| **P6** | `useEffect` side effects + cleanup | `return () => clearInterval(id);` with `[]` | Missing `[]` runs every render (infinite loop risk). |
| **P7** | Speed: `useMemo`, `useCallback`, `React.memo` | `useMemo(() => calc, [deps])` • `useCallback(fn, [deps])` | `useMemo` caches value; `useCallback` caches function ref. |
| **P8** | Custom hook (reuse logic) | `export function useDebounce(val, ms = 400)` | Shares **logic**, NOT state (each user gets own state). |
| **P9** | Controlled (`useState`) vs Uncontrolled (`useRef`) forms | `value + onChange` vs `ref.current.value` | Missing `onChange` locks controlled input read-only. |
| **P10** | Zod schema validation + errors | `Schema.safeParse(form)` • `z.coerce.number()` | HTML `<input type="number">` still returns a string! |
| **P11** | `fetch()` / `axios` + 4 states | `AbortController` + `if (!res.ok) throw` | `AbortController` cancels stale call on unmount/change. |
| **P12** | React Query cache & background sync | `useQuery({ queryKey, queryFn, staleTime })` | `isPending` = no cache yet; `isFetching` = background sync. |
| **P13** | React Router (dynamic, nested, protected) | `<Outlet />`, `useParams()`, `<Navigate to="/login" />` | `<Outlet />` renders active child inside Layout route. |
| **P14** | Global state (Context/Zustand) + deploy | `create((set) => ...)` • `npm run build` • `/* -> /index.html 200` | Rewrite prevents 404 on refreshing nested SPA URLs. |

---

## Quick Test Commands
```bash
# Practice app (Unit I live labs already built!)
cd INT252-ReactJS-Study/practice-app
npm install
npm run dev       # Dev server
npm run lint      # Check code
npm run build     # Build dist/
npm run preview   # Test dist/ locally
```

### Add Extra Packages (When Doing P10–P14)
```bash
npm install zod axios @tanstack/react-query react-router-dom zustand
```
