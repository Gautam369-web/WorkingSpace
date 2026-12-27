# INT252: Web App Development with ReactJS — Complete Book & Practice Hub

Welcome! Ye folder aapka **complete textbook + hands-on practice workspace** hai **INT252 (ReactJS + Vite + Tailwind + Zod + React Query + Router + Zustand/RTK)** ke liye.
Har chapter **simple English + Hinglish** me likha gaya hai — real-life analogies, diagrams, clean code examples, common debugging traps, self-test exercises (with answers), aur exam/viva question banks ke saath!

---

## Course Details (`INT252.pdf`)

| Item | Details |
| :--- | :--- |
| **Course Code & Title** | `INT252: Web App Development with ReactJS` |
| **Credits & Hours** | `L:2  T:0  P:2  Credits:3` (Session 2026-27) |
| **Tech Stack** | **React 19 + Vite + Tailwind CSS + Zod + React Query + React Router + Context / RTK / Zustand** |
| **Text Book** | *React.js Design Patterns* — Anthony Onyekachukwu Okonta (BPB Publications) |
| **Reference Book** | *React: Up & Running* — Stoyan Stefanov (O'Reilly) |

---

## Course Outcomes (CO1 – CO6)

- **CO1:** Explain ES6+ JavaScript features and immutability concepts relevant to React applications.
- **CO2:** Build reusable React functional components using JSX and props.
- **CO3:** Apply React hooks to manage component state and user interactions.
- **CO4:** Demonstrate form handling in React using client-side validation.
- **CO5:** Use client-side routing and API-based data fetching in React applications.
- **CO6:** Use shared state management techniques in React applications.

---

## Book Table of Contents (Read Chapter-by-Chapter)

| Chapter / Unit | Topics Included | Read File |
| :--- | :--- | :--- |
| **Chapter 0 (Preface)** | Plain HTML/JS vs React, `UI = f(state)`, Core Terms (DOM, State, Props, SPA, Vite) | [00-preface-how-react-works.md](./notes/00-preface-how-react-works.md) |
| **Unit I (Chapters 1–2)** | ES6+ JS (`let`/`const`, Arrow, `map`/`filter`/`reduce`, Destructuring, Spread/Rest, Modules, Immutability, Shallow vs Deep Copy, Referential Equality) + SPA/MPA, Vite, Folder Structure, JSX, Render Lifecycle, Virtual DOM & Reconciliation | [unit-01-javascript-and-react-fundamentals.md](./notes/unit-01-javascript-and-react-fundamentals.md) |
| **Unit II (Chapters 3–4)** | Functional Components, Props, Composition (`children`, slots), Conditional Rendering, Lifting State Up, Boundaries + CSS Approaches, Tailwind CSS, Utility-First, Responsive Breakpoints, Reusable UI Patterns, Accessibility & Semantic HTML | [unit-02-component-design-and-styling.md](./notes/unit-02-component-design-and-styling.md) |
| **Unit III (Chapters 5–6)** | Events, `useState`, Batching, Functional Updater, Derived State + `useEffect`, Dependency Array & Cleanup, `useContext`, `useCallback`, `useMemo`, `React.memo`, Custom Hooks, Rules of Hooks, Anti-patterns | [unit-03-states-events-and-hooks.md](./notes/unit-03-states-events-and-hooks.md) |
| **Unit IV (Chapters 7–8)** | Controlled vs Uncontrolled, Form State Patterns, Submission Workflow, Reusable Form Fields, Conditional Forms, Form Accessibility + Client Validation Patterns, Schema Validation Principles, **Zod** Integration & Error Handling | [unit-04-form-handling-and-validation.md](./notes/unit-04-form-handling-and-validation.md) |
| **Unit V (Chapters 9–10)** | HTTP & REST, Fetch vs Axios, 4 UI States, `AbortController`, Client vs Server State, `useEffect` Limits, **React Query**, Caching & Background Sync + React Router (`BrowserRouter`, `Link`/`NavLink`, `useParams`, `useSearchParams`, `Outlet`, Protected Routes, `React.lazy`) | [unit-05-api-communication-and-routing.md](./notes/unit-05-api-communication-and-routing.md) |
| **Unit VI (Chapters 11–12)** | Prop Drilling, Context API, Redux Toolkit (Slices, Actions, Selectors, `createAsyncThunk`), Zustand, State Comparison Matrix + Debugging, React DevTools & Profiler, Performance Issues, Vite Build, `VITE_` Env Vars, Deployment | [unit-06-global-state-debugging-and-deployment.md](./notes/unit-06-global-state-debugging-and-deployment.md) |
| **Lab Workbook** | Step-by-Step Guide, Code & Viva Q&A for **All 14 Practicals** | [practicals-workbook.md](./notes/practicals-workbook.md) |

---

## List of 14 Practicals / Lab Experiments (Checklist)

- [ ] **Practical 1:** JavaScript utility functions (arrow functions, array methods, destructuring, immutability)
- [ ] **Practical 2:** Vite React app setup, project structure, JSX syntax & functional rendering
- [ ] **Practical 3:** Reusable functional components (props, composition, conditional rendering)
- [ ] **Practical 4:** Responsive UI with Tailwind CSS & reusable styling patterns
- [ ] **Practical 5:** Event handling, `useState` & re-render behavior analysis
- [ ] **Practical 6:** Side effects with `useEffect`, cleanup & dependency handling
- [ ] **Practical 7:** Performance optimization using `useCallback`, `useMemo` & `React.memo`
- [ ] **Practical 8:** Custom hooks for reusable component logic
- [ ] **Practical 9:** Controlled & uncontrolled form components with submission handling
- [ ] **Practical 10:** Schema-based form validation using Zod & dynamic errors
- [ ] **Practical 11:** Fetch API / Axios data fetching with loading & error states
- [ ] **Practical 12:** Server state management with React Query (caching & background sync)
- [ ] **Practical 13:** Client-side routing (dynamic, nested & protected routes)
- [ ] **Practical 14:** Global state management (Context / Zustand) & production deployment

---

## How to Study & Practice

1. **Read the Book (`notes/`):** Start from `Chapter 0` through `Unit VI` in order.
2. **Test Yourself:** Solve the Self-Test Exercises & Viva Questions at the end of every Unit.
3. **Run the Practice App (`practice-app/`):**
   ```bash
   cd INT252-ReactJS-Study/practice-app
   npm install
   npm run dev
   ```
   Unit 1 ke interactive JS & React fundamentals labs pehle se bane hain — baaki units aap Practicals Workbook ke saath step-by-step practice kar sakte ho!
