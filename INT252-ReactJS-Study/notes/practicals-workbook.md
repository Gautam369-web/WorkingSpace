# INT252 Practicals Workbook (All 14 Lab Experiments)

Ye workbook `INT252.pdf` me diye gaye **sabhi 14 Practicals / Experiments** ka step-by-step lab guide hai. Har practical me **Aim**, **Hinglish Concept**, **Code / Steps**, **How to Test**, aur **Quick Viva Q&A** diya gaya hai!

---

## Practical 1: ES6+ Utility Functions & Immutability Principles
- **Aim:** Implement JavaScript utility functions using arrow functions, array methods, destructuring, and immutability principles.
- **Hinglish Concept:** Original array/object ko mutate (`.push()`, `.sort()`) kiye bina `.map()`, `.filter()`, `.reduce()`, destructuring aur spread `...` se clean utilities likhna.
- **Code Example (`src/utils/studentUtils.js`):**
  ```js
  export const addStudentImmutable = (list, newStudent) => [...list, newStudent];
  export const removeStudentById = (list, id) => list.filter((s) => s.id !== id);
  export const getAverageMarks = (list) =>
    list.length === 0 ? 0 : list.reduce((sum, { marks }) => sum + marks, 0) / list.length;
  ```
- **How to Test:** `practice-app/` ke Unit 1 Lab me live buttons click karke dekhein ki original array safe rehta hai aur naya array update hota hai!
- **Viva Q:** React me `.push()` ki jagah `[...arr, item]` kyun use karte hain? → **Ans:** Kyunki React `===` (referential equality) se check karta hai; naya array reference na milne par re-render trigger nahi hota.

---

## Practical 2: Vite React Setup, Project Structure, JSX & Functional Rendering
- **Aim:** Set up a React application using Vite and explore project structure, JSX syntax, and functional component rendering.
- **Hinglish Concept:** `create-vite` se React app banana, `index.html → main.jsx → App.jsx` flow samajhna aur JSX expressions `{}` use karna.
- **Commands:**
  ```bash
  npm create vite@latest my-app -- --template react
  cd my-app && npm install && npm run dev
  ```
- **Live Reference in Repo:** `INT252-ReactJS-Study/practice-app/` (`index.html`, `src/main.jsx`, `src/App.jsx`).
- **Viva Q:** `src/main.jsx` me `createRoot()` kya karta hai? → **Ans:** Ye `index.html` ke `<div id="root">` ko pakad kar React tree ko DOM me mount karta hai.

---

## Practical 3: Reusable Functional Components, Props, Composition & Conditional Rendering
- **Aim:** Develop reusable functional components demonstrating props usage, component composition, and conditional rendering.
- **Hinglish Concept:** Props se data pass karna, `children` prop se wrapper frame (`<Card>`) banana, aur ternary/`&&` se conditions ke hisaab se UI dikhana.
- **Code Pattern:**
  ```jsx
  function StatusCard({ title, isActive, children }) {
    return (
      <div className="rounded-xl border p-4">
        <div className="flex justify-between">
          <h3>{title}</h3>
          <span>{isActive ? "Active" : "Paused"}</span>
        </div>
        {children}
      </div>
    );
  }
  ```
- **How to Test:** Ek hi `<StatusCard>` ko `isActive={true}` aur `isActive={false}` ke saath render karke check karein.
- **Viva Q:** `{count && <Badge />}` jab `count = 0` ho toh kya bug aata hai? → **Ans:** Screen par `0` print ho jata hai; fix karne ke liye `{count > 0 && <Badge />}` likhte hain.

---

## Practical 4: Responsive UI with Tailwind CSS & Reusable Styling Patterns
- **Aim:** Design a responsive user interface using Tailwind CSS utility classes and reusable styling patterns.
- **Hinglish Concept:** Mobile-first utility classes (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) aur variant object maps (`variants[variant]`) se clean UI banana.
- **Code Pattern:**
  ```jsx
  <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {cards.map((c) => <CourseCard key={c.id} {...c} />)}
  </section>
  ```
- **How to Test:** Browser DevTools (`F12`) me Mobile (`375px`), Tablet (`768px`), aur Desktop (`1280px`) viewport par grid columns badalte dekhein.
- **Viva Q:** Tailwind me `md:grid-cols-2` ka matlab kya hai? → **Ans:** `768px` ya usse badi screens par 2 columns apply honge (mobile par base class chalegi).

---

## Practical 5: Event Handling, `useState` & Re-Render Behavior Analysis
- **Aim:** Implement event handling and local state management using `useState` and analyze component re-render behavior.
- **Hinglish Concept:** `onClick` handlers, batching, aur functional updater `setCount(prev => prev + 1)` ka behavior observe karna.
- **Code Pattern:**
  ```jsx
  function ReRenderLab() {
    const [count, setCount] = useState(0);
    console.log("Component rendered with count =", count);
    return (
      <button onClick={() => { setCount((c) => c + 1); setCount((c) => c + 1); }}>
        +2 Safely ({count})
      </button>
    );
  }
  ```
- **How to Test:** Console me dekhein ki ek click par do `setCount` calls ke bawajood component **sirf 1 baar** re-render hota hai (Automatic Batching!).
- **Viva Q:** `setCount(count + 1)` ko 2 baar likhne par count sirf `+1` kyun badhta hai? → **Ans:** Dono calls current render ka same `count` snapshot padhti hain; `+2` ke liye `prev => prev + 1` chahiye.

---

## Practical 6: Side Effects (`useEffect`), Cleanup & Dependency Handling
- **Aim:** Manage side effects using `useEffect` and demonstrate effect cleanup and dependency handling.
- **Hinglish Concept:** `[]` vs `[dep]` array samajhna aur timer / listener ko unmount hone par `return () => clearInterval(...)` se saaf karna.
- **Code Pattern:**
  ```jsx
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id); // Cleanup!
  }, []);
  ```
- **How to Test:** Timer component ko ek toggle button se hide/unmount karein aur console me verify karein ki cleanup log print hota hai aur interval ruk jata hai.
- **Viva Q:** Agar `useEffect` me dependency array bilkul na dein toh kya hoga? → **Ans:** Effect har ek render ke baad chalega — agar andar `setState` hua toh infinite loop lag jayega!

---

## Practical 7: Performance Optimization (`useCallback`, `useMemo`, `React.memo`)
- **Aim:** Optimize component performance using `useCallback`, `useMemo`, and `React.memo`.
- **Hinglish Concept:** Expensive filtering ko `useMemo` se cache karna, callback reference ko `useCallback` se stable rakhna, aur `React.memo` se unnecessary child re-renders rokna.
- **Code Pattern:**
  ```jsx
  const ChildBtn = React.memo(({ onAction }) => {
    console.log("Child rendered!");
    return <button onClick={onAction}>Run</button>;
  });
  const onAction = useCallback(() => console.log("Clicked"), []);
  const total = useMemo(() => heavySum(items), [items]);
  ```
- **How to Test:** Unrelated parent state (like theme toggle) change karke console check karein — `"Child rendered!"` print NAHI hoga!
- **Viva Q:** Sirf `React.memo` lagane ke baad bhi child kab re-render ho jata hai? → **Ans:** Jab parent har render par naya inline function ya object prop pass kare (`useCallback`/`useMemo` ke bina).

---

## Practical 8: Custom Hooks for Reusable Logic
- **Aim:** Create and use a custom hook to encapsulate and reuse component logic.
- **Hinglish Concept:** Repetitive `useState` + `useEffect` logic (jaise `useDebounce` ya `useLocalStorage`) ko ek `use...` hook me nikaalna.
- **Code Pattern (`src/hooks/useDebounce.js`):**
  ```js
  import { useState, useEffect } from "react";
  export function useDebounce(value, delay = 400) {
    const [debounced, setDebounced] = useState(value);
    useEffect(() => {
      const t = setTimeout(() => setDebounced(value), delay);
      return () => clearTimeout(t);
    }, [value, delay]);
    return debounced;
  }
  ```
- **How to Test:** Search box me fast type karein aur dekhein ki `debounced` value typing rukne ke 400ms baad hi update hoti hai!
- **Viva Q:** Kya do components same custom hook use karne par same state share karte hain? → **Ans:** Nahi! Custom hook sirf **logic** share karta hai; har component ko apni independent state milti hai.

---

## Practical 9: Controlled & Uncontrolled Forms + Submission Workflow
- **Aim:** Build controlled and uncontrolled form components with proper form submission handling.
- **Hinglish Concept:** `useState` controlled inputs vs `useRef` uncontrolled inputs, `e.preventDefault()`, submitting disable state, aur form reset.
- **How to Test:** Controlled input me live character count display karein, submit par loading state dikhayein, aur reset karein; uncontrolled form me `ref.current.value` read karein.
- **Viva Q:** Controlled input me `value={state}` ke saath `onChange` na lagayein toh kya hoga? → **Ans:** Input read-only lock ho jayega — user kuch type nahi kar payega!

---

## Practical 10: Schema-Based Form Validation Using Zod
- **Aim:** Implement schema-based form validation using Zod and display validation errors dynamically.
- **Hinglish Concept:** `z.object(...)` schema banakar `safeParse()` aur `error.flatten().fieldErrors` se har field ke niche exact red error message dikhana.
- **Install & Code:** `npm install zod` → use `z.string().email()`, `z.coerce.number()`, `.refine()`, and `noValidate` on `<form>`.
- **How to Test:** Invalid email aur mismatch passwords submit karke live field-specific error messages check karein.
- **Viva Q:** `z.coerce.number()` kyun zaroori hota hai HTML inputs ke saath? → **Ans:** Kyunki `<input type="number">` bhi JS me `string` return karta hai, aur `coerce.number()` use automatically number me convert karke validate karta hai.

---

## Practical 11: Fetching Server Data with Fetch API / Axios (Loading & Error States)
- **Aim:** Fetch and display server data using Fetch API or Axios with proper loading and error state handling.
- **Hinglish Concept:** `useEffect` + `AbortController` (ya Axios) se API call karna aur Loading, Error, Empty, aur Success chaaro states handle karna.
- **How to Test:** Valid API (`https://jsonplaceholder.typicode.com/posts?_limit=5`) aur ek intentional wrong URL test karke loading spinner aur error fallback verify karein.
- **Viva Q:** `fetch()` me `AbortController` kyun use karte hain? → **Ans:** Component unmount hone ya naya search trigger hone par purani pending request cancel karne ke liye (race conditions rokne ke liye).

---

## Practical 12: Server State Management with React Query
- **Aim:** Manage server state using React Query, demonstrating caching and background data synchronization.
- **Hinglish Concept:** `QueryClientProvider`, `useQuery` (`queryKey`, `staleTime`), aur `useMutation` + `invalidateQueries` se automatic cache aur instant screen updates.
- **Install:** `npm install @tanstack/react-query`
- **How to Test:** Page view switch karke wapas aayein (cached data turant dikhega bina spinner!), aur tab switch karke wapas aane par background sync dekhein.
- **Viva Q:** `isPending` aur `isFetching` me kya farq hai? → **Ans:** `isPending` tab true hota hai jab cache me koi data nahi (first load); `isFetching` har background sync ke waqt bhi true hota hai.

---

## Practical 13: Client-Side Routing (Dynamic, Nested & Protected Routes)
- **Aim:** Implement client-side routing with dynamic routes, nested routes, and protected routes.
- **Hinglish Concept:** `react-router-dom` ke `<BrowserRouter>`, `<Routes>`, `<Outlet />`, `useParams()`, `useSearchParams()`, `<Navigate>`, aur `React.lazy()` code splitting use karna.
- **Install:** `npm install react-router-dom`
- **How to Test:** `/courses/int252` par `useParams` check karein, `/dashboard/settings` par nested `<Outlet />` dekhein, aur login toggle false karke `/dashboard` kholne par `/login` redirect verify karein.
- **Viva Q:** `<Outlet />` ka kya kaam hai? → **Ans:** Parent layout route ke andar matching child route component ko render karne ki jagah!

---

## Practical 14: Global State (Context / Zustand) & Production Deployment
- **Aim:** Develop a React application using global state management with Context or Zustand and deploy the production build.
- **Hinglish Concept:** Context API ya Zustand store banakar multiple routes/components me cart/auth state share karna, `.env.local` (`VITE_`) set karna, aur `npm run build` deploy karna.
- **Steps:**
  1. Create Zustand store (`create`) or Context Provider (`createContext` + `useContext`).
  2. Read non-secret config via `import.meta.env.VITE_APP_NAME`.
  3. Run `npm run lint && npm run build && npm run preview`.
  4. Add SPA rewrite rule (`vercel.json` / `_redirects`) and deploy `dist/` to Vercel/Netlify.
- **Viva Q:** Production deploy ke baad `/courses/42` par refresh karne par 404 kyun aata hai aur kaise fix karte hain? → **Ans:** Kyunki static host server par `/courses/42` file nahi hoti; rewrite rule (`/* -> /index.html 200`) lagakar React Router ko URL handle karne dete hain.
