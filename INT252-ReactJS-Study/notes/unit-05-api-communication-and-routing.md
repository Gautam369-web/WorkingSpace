# Unit V: Internet Se Data Lana (APIs) & Multiple Pages (Routing)

> **Is Unit me kya seekhoge?**
> 1. Server se **data kaise mangwayein** (`fetch`, `axios`, aur **React Query**) (Chapter 9)
> 2. Bina page reload kiye **ek page se doosre page** par kaise jayein (**React Router**) (Chapter 10)
> **Practicals:** Practical 11, 12 & 13
> **Course Outcome (CO5):** Use client-side routing and API-based data fetching in React applications.

---

# Chapter 9: Client-Server Communication (Internet Se Data Lana)

---

## 9.1 HTTP & REST (Browser aur Server Ki Baat-Cheet)

**Real-Life Example:**
- **Aapka Browser (React)** = Restaurant ka **Customer** (dining table par).
- **Backend Server + Database** = **Kitchen** (jahan data banta aur store hota hai).
- **HTTP Request / Response** = **Waiter** (order le jata hai aur khana/JSON wapas lata hai!).

**REST API ke 4 Main Actions:**
| Action | Meaning (1 Line!) | Status Code |
| :--- | :--- | :--- |
| **`GET`** | Data padho / mangwao | `200 OK` |
| **`POST`** | Naya data save karo | `201 Created` |
| **`PUT` / `PATCH`** | Purana data update karo (`PUT` = poora, `PATCH` = thoda) | `200 OK` |
| **`DELETE`** | Data delete karo | `200 OK` |
*(Error codes: `400` = galat input, `401` = login nahi, `404` = nahi mila, `500` = server crash!)*

---

## 9.2 `fetch()` vs `Axios`

Dono internet se JSON data lane ke tools hain:
- **`fetch()` (Built-in, free):** Har browser me pehle se hai. Bas 2 baatein yaad rakho:
  1. `await res.json()` manually likhna padta hai.
  2. `404` aane par khud error **nahi** deta — `if (!res.ok) throw new Error(...)` likhna padta hai!
- **`Axios` (`npm install axios`):** Extra helper library — JSON seedha `res.data` me milta hai aur `404`/`500` par khud error throw karta hai!

**Simple `fetch()` Example (`useEffect` + `AbortController`):**
```jsx
import { useState, useEffect } from "react";

function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController(); // Page chhodte hi purani call cancel!

    async function getUsers() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Data nahi mila!");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getUsers();
    return () => controller.abort(); // Cleanup!
  }, []);

  // 4 UI States handle kiye!
  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  if (users.length === 0) return <p>Koi user nahi mila!</p>;

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}
```
**4 UI States (Har API page me zaroori!):**
1. **Loading** (jab tak data aa raha hai)
2. **Error** (agar net band ho ya server fail ho)
3. **Empty** (agar list khaali `[]` aaye)
4. **Success** (asli list dikhao!)

**Axios Shortcut:**
```js
import axios from "axios";
const res = await axios.get("https://jsonplaceholder.typicode.com/users");
console.log(res.data); // Seedha array mil gaya!
```

---

## 9.3 Client State vs Server State

| Cheez | Client State | Server State |
| :--- | :--- | :--- |
| **Kahan rehta hai?** | Sirf aapke browser me (e.g., `darkMode`, `popupOpen`) | Door kisi Server/Database me (e.g., products, orders) |
| **Problem** | Hamesha turant fresh | Purana ho sakta hai (kyunki koi aur bhi change kar sakta hai!) |

---

## 9.4 `useEffect` Se Data Lane Ki 4 Problems (Isliye React Query Aaya!)

1. **No Caching:** Home se Courses par jao → spinner → Home → wapas Courses → **phir se spinner!**
2. **Duplicate Calls:** 2 boxes same data mangein toh 2 baar net call jaati hai!
3. **Race Condition:** Pehli slow request baad me aake nayi screen ka data bigaad sakti hai!
4. **Lamba Code:** Har page me `loading`, `error`, `try/catch` baar-baar likhna padta hai.

---

## 9.5 React Query (TanStack Query — Smart Data Helper!)

**Real-Life Example:**
**React Query** ek smart helper hai jo **server ka data fridge (cache) me yaad rakhta hai**!
- Dobara wahi page kholo → turant fridge se dikha dega (zero wait!).
- Background me chupchaap kitchen (server) se check karke fresh data le aata hai (**Background Sync**)!

```bash
npm install @tanstack/react-query
```

```jsx
import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const queryClient = new QueryClient();

// Step 1: App ko Provider me wrap karo
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Courses />
    </QueryClientProvider>
  );
}

// Step 2: Data lao using useQuery()!
function Courses() {
  const qc = useQueryClient();

  const { data = [], isPending, isError } = useQuery({
    queryKey: ["courses"],                                // Cache ka naam
    queryFn: () => fetch("/api/courses").then((r) => r.json()),
    staleTime: 60 * 1000,                                 // 1 minute tak fresh maano!
  });

  // Step 3: Naya data add karke cache refresh karo!
  const addCourse = useMutation({
    mutationFn: (course) =>
      fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(course),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["courses"] }),
  });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error loading courses!</p>;
  return <p>Total Courses: {data.length}</p>;
}
```
- **`staleTime`:** Kitni der tak data ko "fresh" maana jaye (dubara fetch na ho).
- **`gcTime`:** Screen chhodne ke baad kitni der cache memory me yaad rakha jaye (default 5 min).
- **`isPending` vs `isFetching`:** Pehli baar load = `isPending`. Background refresh = `isFetching`.

---

# Chapter 10: Client-Side Routing & Navigation (Multiple Pages!)

---

## 10.1 React Router Kya Karta Hai?

**Real-Life Example:**
Normal `<a href="/about">` poori website ko white flash ke saath reload karta hai!
**React Router (`react-router-dom`)** sirf browser ka URL bar badalta hai (using History API) aur bina reload kiye andar ka screen turant swap kar deta hai!

```bash
npm install react-router-dom
```

---

## 10.2 Basic Setup (`BrowserRouter`, `Routes`, `Route`)

```jsx
import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        {/* NavLink active link ko highlight karne me help karta hai! */}
        <NavLink to="/about" className={({ isActive }) => (isActive ? "font-bold" : "")}>
          About
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<h1>404 - Page Nahi Mila!</h1>} />
      </Routes>
    </BrowserRouter>
  );
}
```
*(Code se doosre page par bhejne ke liye: `const navigate = useNavigate(); navigate("/home");`)*

---

## 10.3 Dynamic Routes (`useParams`) & Query Params (`useSearchParams`)

1. **Dynamic Route (`/courses/:id`):** 1,000 courses ke liye 1,000 `<Route>` nahi likhte!
   ```jsx
   // Route: <Route path="/courses/:id" element={<CoursePage />} />
   import { useParams } from "react-router-dom";

   function CoursePage() {
     const { id } = useParams(); // URL "/courses/101" -> id = "101"
     return <h1>Course Number: {id}</h1>;
   }
   ```
2. **Query Params (`/search?q=react`):** URL me `?` ke baad wale filter padhne ke liye:
   ```jsx
   import { useSearchParams } from "react-router-dom";
   const [params, setParams] = useSearchParams();
   const q = params.get("q") || "";
   ```

---

## 10.4 Nested Routes & Layout (`<Outlet />`)

Socho `/dashboard` aur `/dashboard/settings` dono par **Left Sidebar** same dikhana hai!
Parent layout me bas **`<Outlet />`** likh do — child page usi jagah aa jayega!

```jsx
function DashboardLayout() {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <aside>Sidebar Menu</aside>
      <main>
        <Outlet /> {/* Active child page YAHAN dikhega! */}
      </main>
    </div>
  );
}

// Route setup:
<Route path="/dashboard" element={<DashboardLayout />}>
  <Route index element={<DashboardHome />} />      {/* /dashboard */}
  <Route path="settings" element={<Settings />} /> {/* /dashboard/settings */}
</Route>
```

---

## 10.5 Protected Routes (Bina Login Entry Band!)

```jsx
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ isLoggedIn }) {
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />; // Seedha login bhej do!
  }
  return <Outlet />; // Login hai -> andar aane do!
}
```

---

## 10.6 Route-Based Code Splitting (`React.lazy` + `Suspense`)

Heavy page (jaise Admin Charts) ko shuru me download mat karo — user click kare **tabhi download ho!**
```jsx
import { lazy, Suspense } from "react";

const AdminPage = lazy(() => import("./AdminPage"));

// Wrap Routes inside Suspense:
<Suspense fallback={<p>Page load ho raha hai...</p>}>
  <AdminPage />
</Suspense>
```

---

## Self-Test (Check Karo Kitna Samajh Aaya!)

1. **Q1:** `fetch()` me agar server `404` de toh kya wo `catch` me chala jata hai?
2. **Q2:** Nested route layout me child page dikhane ke liye kaunsa tag lagate hain?
3. **Q3:** React Query me data wapas aane par turant bina spinner kyun dikhta hai?

<details>
<summary>Click karke Answer Dekho</summary>

1. **Nahi!** `fetch()` sirf network fail par reject hota hai — `if (!res.ok) throw new Error(...)` manually likhna padta hai!
2. **`<Outlet />`**!
3. Kyunki wo pehle aaya hua data **cache** (memory) me save rakhta hai!

</details>

---

## Exam / Viva Quick Answers

1. **Client State vs Server State?** — Client state is local UI memory (theme, modal); Server state lives remotely in a backend DB and can go stale.
2. **Why React Query over `useEffect`?** — Built-in caching, deduplication, loading/error flags, retries, and background sync.
3. **`<Link>` vs `<NavLink>`?** — Both avoid page reloads; `<NavLink>` also provides `isActive` for active menu styling.
4. **What does `<ProtectedRoute>` return when unauthenticated?** — `<Navigate to="/login" replace />`.
