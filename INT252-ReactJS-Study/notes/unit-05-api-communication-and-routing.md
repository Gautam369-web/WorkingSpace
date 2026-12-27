# Unit V: Client-Server Communication & Client-Side Routing

> **Course Outcome (CO5):** Use client-side routing and API-based data fetching in React applications.
> **Syllabus Coverage:**
> - **Chapter 9 — Client Server Communication:** HTTP & REST Principles, Fetch API vs Axios, Loading/Error/Empty States, Side Effects & `AbortController`, Client State vs Server State, Limitations of `useEffect`, React Query (TanStack Query), Caching & Background Sync
> - **Chapter 10 — Client-Side Routing and Navigation:** Client-Side Routing Fundamentals, Router Config, Navigation (`Link`, `NavLink`, `useNavigate`), Dynamic Routes & Params, Query Params (`useSearchParams`), Nested & Layout Routes (`Outlet`), Protected Routes, Route-Based Code Splitting (`React.lazy` + `Suspense`)
> - **Practicals Covered:** Practical 11, Practical 12 & Practical 13

---

# Chapter 9: Client-Server Communication

## 9.1 HTTP Fundamentals & REST Principles

React runs in the browser; database data lives on a remote server. They talk over **HTTP** using **REST APIs** (JSON messages):
- **Request:** Method (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) + URL (`/api/courses/1`) + Headers (`Content-Type`, `Authorization`) + Optional Body (JSON).
- **Response:** Status Code (`200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `404 Not Found`, `500 Server Error`) + JSON Data.

---

## 9.2 Fetch API vs Axios Usage Patterns

| Feature | Native `fetch()` (Built-in) | Axios (`npm install axios`) |
| :--- | :--- | :--- |
| **Installation** | Built into every browser (0 KB) | External library |
| **JSON Parsing** | Manual (`await res.json()`) | **Automatic** (`res.data`) |
| **404 / 500 Errors** | **Does NOT throw!** Must check `if (!res.ok)` manually! | **Automatically rejects** Promise on 4xx/5xx! |
| **Interceptors (Auth headers)** | Manual wrapper needed | Built-in `axios.interceptors`! |

### Fetch API Example (With Proper Error Check & `AbortController`!)
```jsx
useEffect(() => {
  const controller = new AbortController(); // Cancel request if user leaves page!

  async function loadUsers() {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("https://jsonplaceholder.typicode.com/users", {
        signal: controller.signal,
      });
      if (!res.ok) {
        throw new Error(`HTTP Error: ${res.status}`); // Fetch won't throw on 404 by itself!
      }
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      if (err.name !== "AbortError") setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  loadUsers();
  return () => controller.abort(); // Cleanup prevents race condition!
}, []);
```

### Axios Clean Pattern (Central Instance + `POST`)
```js
// src/api/client.js
import axios from "axios";

export const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 8000,
});

// Usage:
const res = await api.get("/users");       // res.data already parsed JSON!
await api.post("/posts", { title: "Hi" }); // Automatic JSON stringify!
```

---

## 9.3 Handling the 4 UI States (Loading, Error, Empty, Success)

Professional React components NEVER assume data is immediately ready! Always handle all 4 states cleanly:
```jsx
if (loading) return <p>Loading courses...</p>;
if (error) return <p className="text-red-600">Error: {error}</p>;
if (courses.length === 0) return <p>No courses found. Add one!</p>;
return <ul>{courses.map((c) => <li key={c.id}>{c.title}</li>)}</ul>;
```

---

## 9.4 Client State vs Server State (Bahut Important Difference!)

| Aspect | Client State | Server State |
| :--- | :--- | :--- |
| **Where it lives** | Inside browser memory (`isModalOpen`, `theme`, `searchText`) | On a remote backend database! |
| **Ownership** | Only this user/tab owns it | Shared (other users can edit it anytime!) |
| **Synchronization** | Always 100% up-to-date instantly | Asynchronous, can become **stale (purana)**! |

---

## 9.5 Limitations of `useEffect` for Data Fetching

Manual `useEffect` fetching works for tiny demos, par real apps me **5 badi problems** aati hain:
1. **No Caching:** User `/courses` se `/about` jaakar wapas `/courses` aaye → phir se spinner + dubara network fetch!
2. **Duplicate Requests:** Agar Navbar aur Sidebar dono same API call karein → 2 network calls jaati hain.
3. **Race Conditions:** User jaldi-jaldi tab A → B click kare, aur A ka slow response baad me aake B ke data ko overwrite kar de!
4. **Repetitive Boilerplate:** Har component me `loading`, `error`, `data`, `try/catch` likhna padta hai.
5. **No Background Sync:** Tab switch karke wapas aane par stale data automatically refresh nahi hota.

---

## 9.6 Server State Management with React Query (TanStack Query)

**React Query (`@tanstack/react-query`)** upar ki saari 5 problems 10 lines me solve kar deta hai!

### Setup (`App.jsx` / `main.jsx`)
```jsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CoursesPage />
    </QueryClientProvider>
  );
}
```

### Fetching (`useQuery`) & Mutating (`useMutation`)
```jsx
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

function CoursesPage() {
  const queryClient = useQueryClient();

  // 1. Fetch + Auto Cache + Auto Retry + Window Focus Sync!
  const { data: courses = [], isPending, isError, error } = useQuery({
    queryKey: ["courses"],
    queryFn: () => fetch("/api/courses").then((r) => {
      if (!r.ok) throw new Error("Failed");
      return r.json();
    }),
    staleTime: 1000 * 60, // 1 minute tak data fresh mana jayega (no refetch!)
  });

  // 2. Mutation (POST) + Auto Cache Refresh!
  const addMutation = useMutation({
    mutationFn: (newCourse) =>
      fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCourse),
      }),
    onSuccess: () => {
      // Purana cache invalidate karo -> React Query background me fresh list le aayega!
      queryClient.invalidateQueries({ queryKey: ["courses"] });
    },
  });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return <div>Total courses: {courses.length}</div>;
}
```

### Caching & Background Synchronization Terms
- **`staleTime`** *(default `0`)*: Kitni der tak fetched data ko "Fresh" maana jaye. Fresh data par component mount hone par naya API call nahi hota!
- **`gcTime`** *(Garbage Collection Time, default 5 mins)*: Jab component screen se hat jaye, tab tak inactive cache memory me kitni der safe rahega!
- **Background Revalidation (`isFetching` vs `isPending`):** User ko turant cached data dikhta hai (zero spinner!) aur React Query silently background me check karke update kar deta hai!

---

# Chapter 10: Client-Side Routing and Navigation

## 10.1 Client-Side Routing Fundamentals

Purane websites me `/about` click karne par server se poora naya HTML download hota tha.
**Client-Side Routing** (**React Router** via `react-router-dom`) browser ke **History API (`window.history.pushState`)** ko use karke URL bar update karta hai aur bina page reload kiye sirf matching React component screen par swap karta hai!

---

## 10.2 Routing Configuration Setup (`BrowserRouter`, `Routes`, `Route`)

```bash
npm install react-router-dom
```

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="*" element={<NotFound />} /> {/* Catch-all 404! */}
      </Routes>
    </BrowserRouter>
  );
}
```

---

## 10.3 Navigation Between Views (`<Link>`, `<NavLink>`, `useNavigate`)

1. **`<Link to="/about">`:** Normal SPA navigation without page refresh (NEVER use `<a href="/about">` for internal links!).
2. **`<NavLink to="/about">`:** Automatically tells you `isActive` so you can highlight the active navbar link!
   ```jsx
   <NavLink
     to="/courses"
     className={({ isActive }) => (isActive ? "font-bold text-blue-600" : "text-slate-600")}
   >
     Courses
   </NavLink>
   ```
3. **`useNavigate()`:** Programmatic redirect after login or button click:
   ```jsx
   const navigate = useNavigate();
   navigate("/dashboard", { replace: true }); // `replace: true` prevents Back button returning to /login!
   ```

---

## 10.4 Dynamic Routes (`useParams`) & Query Parameters (`useSearchParams`)

1. **Dynamic Route Params (`/courses/:courseId`):**
   ```jsx
   import { useParams } from "react-router-dom";

   function CourseDetail() {
     const { courseId } = useParams(); // URL "/courses/int252" -> "int252"
     return <h1>Course ID: {courseId}</h1>;
   }
   ```
2. **Query Parameters (`/search?q=hooks&sort=asc`):**
   ```jsx
   import { useSearchParams } from "react-router-dom";

   function SearchPage() {
     const [searchParams, setSearchParams] = useSearchParams();
     const query = searchParams.get("q") || "";

     return (
       <input
         value={query}
         onChange={(e) => setSearchParams({ q: e.target.value })}
       />
     );
   }
   ```

---

## 10.5 Nested Routes & Layout Routes (`<Outlet />`)

Jab multiple pages (`/dashboard`, `/dashboard/profile`, `/dashboard/settings`) ko ek shared Sidebar chahiye ho, toh parent `<Route>` me **`<Outlet />`** lagate hain (`<Outlet />` placeholder hai jahan active child route render hota hai!):

```jsx
function DashboardLayout() {
  return (
    <div className="flex gap-6">
      <aside>
        <Link to="/dashboard">Overview</Link>
        <Link to="/dashboard/settings">Settings</Link>
      </aside>
      <main>
        <Outlet /> {/* Child page yahin render hoga! */}
      </main>
    </div>
  );
}

// Routes config:
<Route path="/dashboard" element={<DashboardLayout />}>
  <Route index element={<DashboardHome />} />       {/* Matches /dashboard */}
  <Route path="settings" element={<Settings />} />  {/* Matches /dashboard/settings */}
</Route>
```

---

## 10.6 Protected Routes (Auth Guard)

Jab bina login kiye `/dashboard` open karne par user ko `/login` bhejna ho:

```jsx
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ isLoggedIn }) {
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />; // User logged in hai -> child route dikhao!
}

// Usage:
<Route element={<ProtectedRoute isLoggedIn={Boolean(user)} />}>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/profile" element={<Profile />} />
</Route>
```

---

## 10.7 Route-Based Code Splitting (`React.lazy` + `Suspense`)

Agar app me 30 pages hain (e.g., ek heavy Admin Analytics chart page), toh first load par sabhi 30 pages ka JS download karwana slow hota hai!
**`React.lazy()`** se har page ka JS **tabhi download hota hai jab user us route par click kare**:

```jsx
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

// Separate chunk file generated during `npm run build`!
const AdminAnalytics = lazy(() => import("./pages/AdminAnalytics"));

function AppRoutes() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <Routes>
        <Route path="/admin" element={<AdminAnalytics />} />
      </Routes>
    </Suspense>
  );
}
```

---

## Common Mistakes & Debugging Traps

1. **Expecting `fetch()` to reject on HTTP `404` or `500`:** `fetch()` ONLY rejects on network failure (offline)! Always check `if (!res.ok) throw new Error(...)`.
2. **No `AbortController` in `useEffect` fetch:** Fast tab switching can cause stale earlier responses to overwrite newer data!
3. **Using `<a href="/courses">` in React Router:** Causes full browser page reload and wipes out all React state! Use `<Link to="/courses">`.
4. **Forgetting `<Outlet />` in a Layout Route:** Child routes render blank because React Router has nowhere to place them!

---

## Self-Test Exercises (With Answer Key)

1. **Q1:** Why does `fetch("/api/missing")` enter the `try` block instead of `catch` even when the server returns `404 Not Found`?
2. **Q2:** In React Query, what is the difference between `staleTime` and `gcTime`?
3. **Q3:** You have a nested route `<Route path="/app" element={<AppLayout />}>` with child `<Route path="notes" element={<Notes />} />`. Which component must `<AppLayout />` render for `<Notes />` to appear?
4. **Q4:** How do you prevent a heavy Admin Dashboard page from increasing the initial Home Page JavaScript bundle?

<details>
<summary>Click to Reveal Answer Key</summary>

1. By design, the Web `fetch()` API only rejects its Promise on network/CORS failures — HTTP error status codes like `404` or `500` resolve normally with `res.ok === false`, so you must throw manually (`if (!res.ok) throw ...`).
2. `staleTime` determines how long cached data is considered fresh (skipping background refetches on mount), whereas `gcTime` determines how long **unused/inactive** cached data remains in memory before being deleted.
3. **`<Outlet />`** from `"react-router-dom"`.
4. Use **route-based code splitting**: `const AdminDashboard = lazy(() => import("./AdminDashboard"))` wrapped inside `<Suspense fallback={...}>`!

</details>

---

## Exam / Viva Quick Question Bank

1. **Q: Differentiate between Client State and Server State.**
   - **Ans:** Client state is local, synchronous UI state owned exclusively by the browser session (theme, modal toggle, form input). Server state resides remotely on a backend, is asynchronous, shared among users, and can become stale — requiring caching and re-synchronization tools like React Query.
2. **Q: List 3 advantages of React Query over raw `useEffect` fetching.**
   - **Ans:** (1) Automatic caching and request deduplication, (2) Built-in `isPending`/`isError` states and automatic retries, (3) Background refetching on window focus and easy invalidation after mutations (`invalidateQueries`).
3. **Q: What is the difference between `<Link>` and `<NavLink>` in React Router?**
   - **Ans:** Both navigate without reloading the page, while `<NavLink>` automatically knows whether its `to` path matches the current URL (`isActive`), making active menu highlighting easy.
4. **Q: How does `<ProtectedRoute>` work in React Router?**
   - **Ans:** It checks authentication state; if unauthenticated, it returns `<Navigate to="/login" replace />` to redirect away, otherwise it renders `<Outlet />` to display the protected child routes.
