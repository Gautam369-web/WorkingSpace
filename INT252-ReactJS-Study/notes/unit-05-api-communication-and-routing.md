# Unit V: APIs, React Query & Routing (Visual Notes)

> **CO5** • **Practicals:** P11, P12 & P13

```mermaid
flowchart LR
  UI["React Page"] -- "GET / POST" --> RQ["React Query Cache"]
  RQ <--> S["Server / REST API"]
  R["React Router"] -- "No Reload" --> UI
```

---

## Part A: Client-Server Communication

### 1. HTTP & REST Basics
- **Hinglish:** Browser = Customer • HTTP = Waiter • Server = Kitchen • JSON = Khana!
- **Methods:** `GET` (Read) • `POST` (Create `201`) • `PUT` (Replace) • `PATCH` (Partial update) • `DELETE` (Remove).
- **Status Codes:** `200` OK • `201` Created • `400` Bad Input • `401` Not Logged In • `404` Not Found • `500` Server Error.

### 2. Fetch API vs Axios

| Feature | `fetch()` (Built-in) | Axios (`npm i axios`) |
| :--- | :--- | :--- |
| **Size** | 0 KB (built-in) | Extra library |
| **JSON Parse** | Manual (`await res.json()`) | Auto (`res.data`) |
| **404 / 500** | Does NOT throw! Check `res.ok` | Auto throws error |
| **Auth Headers** | Manual wrapper | Built-in `interceptors` |

```jsx
// Always use AbortController cleanup in useEffect fetch!
useEffect(() => {
  const c = new AbortController();
  fetch("/api/users", { signal: c.signal })
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(setUsers)
    .catch((e) => { if (e.name !== "AbortError") setErr(e.message); });
  return () => c.abort(); // cancels old call on leave!
}, []);
```

### 3. Handle All 4 UI States
`Loading` (spinner) • `Error` (retry msg) • `Empty` (`[]` msg) • `Success` (data list).

### 4. Client State vs Server State
- **Client State:** Local browser UI (`darkMode`, `modalOpen`). Always fresh.
- **Server State:** Remote DB data (shared by others). Can get **stale (purana)**!

### 5. Why `useEffect` Fetch Falls Short → **React Query**
- **`useEffect` problems:** No cache (spinner every visit), duplicate calls, race conditions, boilerplate, no background sync.
- **React Query (`@tanstack/react-query`) solves ALL 5!** (Cache fridge + auto background refresh!)

```jsx
const { data, isPending, isError } = useQuery({
  queryKey: ["courses"],
  queryFn: () => fetch("/api/courses").then((r) => r.json()),
  staleTime: 60_000, // 1 min fresh (no refetch!)
});
// After POST mutation:
queryClient.invalidateQueries({ queryKey: ["courses"] }); // auto refreshes list!
```
*(**`staleTime`** = how long data counts as fresh • **`gcTime`** = how long unused cache stays in RAM • **`isPending`** = first load vs **`isFetching`** = background sync.)*

---

## Part B: Client-Side Routing (`react-router-dom`)

```mermaid
flowchart TD
  BR["BrowserRouter"] --> L["Layout (Sidebar + Outlet)"]
  L --> H["/ (Home)"]
  L --> C["/courses/:id (useParams)"]
  L --> P["ProtectedRoute (Login Check)"]
  P -- "No" --> LO["/login"]
  P -- "Yes" --> D["/dashboard"]
```

### Routing Cheat Sheet

| Need | Code | Meaning (Hinglish) |
| :--- | :--- | :--- |
| **Setup** | `<BrowserRouter><Routes><Route /></Routes></BrowserRouter>` | URL → Component map |
| **Navigate** | `<Link to="/about">` / `<NavLink>` | Zero-reload switch (`NavLink` adds `isActive`) |
| **Code Redirect** | `const nav = useNavigate(); nav("/home")` | Button / login redirect |
| **Dynamic Param** | `/courses/:id` → `useParams()` | 1 page for 1,000 IDs |
| **Query Param** | `/search?q=hi` → `useSearchParams()` | Read `?q=` filter |
| **Nested Layout** | Parent renders `<Outlet />` | Child page placeholder! |
| **Auth Guard** | `if (!user) return <Navigate to="/login" replace />` | Lock private pages |
| **404 Fallback** | `<Route path="*" element={<NotFound />} />` | Unknown URL |
| **Code Splitting** | `const Page = lazy(() => import("./Page"))` + `<Suspense>` | Load heavy page on click |

---

## Common Traps (1 Glance)

| Mistake | Fix |
| :--- | :--- |
| Expecting `fetch` to fail on `404` | Add `if (!res.ok) throw new Error(...)` |
| Using `<a href="/about">` | Use `<Link to="/about">` (no reload!) |
| Missing `<Outlet />` in layout | Child route won't appear without `<Outlet />` |
| No `AbortController` in `useEffect` | Stale response can overwrite newer data |

## Quick Viva Check

| Question | Short Answer |
| :--- | :--- |
| Client vs Server state? | Local UI memory vs remote shared DB data that can go stale. |
| `staleTime` vs `gcTime`? | Fresh window vs unused cache retention time in memory. |
| `<Link>` vs `<NavLink>`? | Both skip reload; `<NavLink>` gives `isActive` for active styling. |
| What is `<Outlet />`? | Slot inside a Layout route where active child route renders. |
