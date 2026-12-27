# INT252: ReactJS — Visual Cheat Notes (EN + Hinglish)

> `INT252: Web App Development with ReactJS` (`L:2 T:0 P:2 Credits:3`)
> **Books:** *React.js Design Patterns* (Okonta) • *React: Up & Running* (Stefanov)
> **Rule:** Change the **data (state)** → React updates the **screen (UI)**!

```mermaid
flowchart LR
  U1["U1: JS + Vite"] --> U2["U2: Cards + Tailwind"]
  U2 --> U3["U3: State + Hooks"]
  U3 --> U4["U4: Forms + Zod"]
  U4 --> U5["U5: API + Router"]
  U5 --> U6["U6: Global + Deploy"]
```

## All Units in 1 Glance (Click Any File!)

| File | Core Idea (EN) | Core Idea (Hinglish) | Labs |
| :--- | :--- | :--- | :--- |
| **[00 Preface](./notes/00-preface-how-react-works.md)** | `UI = f(state)` + 7 key terms | Data badlo → screen khud badlegi | — |
| **[Unit I](./notes/unit-01-javascript-and-react-fundamentals.md)** | ES6+ copy rules, Vite, JSX, Virtual DOM | Purana data mat badlo — nayi copy banao | P1–P2 |
| **[Unit II](./notes/unit-02-component-design-and-styling.md)** | Props, `children`, Lifting State, Tailwind, a11y | 1 Card banao, Props daal ke 100 baar use karo | P3–P4 |
| **[Unit III](./notes/unit-03-states-events-and-hooks.md)** | `useState`, Batching, `useEffect` cleanup, Memo, Custom Hooks | Memory + timers + speed rules | P5–P8 |
| **[Unit IV](./notes/unit-04-form-handling-and-validation.md)** | Controlled vs Uncontrolled, 1-Object Form, Zod `safeParse` | Forms padho + Zod se galat input roko | P9–P10 |
| **[Unit V](./notes/unit-05-api-communication-and-routing.md)** | Fetch/Axios, 4 states, React Query cache, React Router (`<Outlet />`) | Net se data lao + bina reload pages badlo | P11–P13 |
| **[Unit VI](./notes/unit-06-global-state-debugging-and-deployment.md)** | Context, RTK, Zustand, Profiler, `VITE_`, Vercel/Netlify | Poore app me data share + online live karo | P14 |
| **[Practicals](./notes/practicals-workbook.md)** | All 14 lab goals, key code & 1-line Viva answers | Saare 14 practicals 1 page me! | P1–P14 |

## Run Practice App (Unit I Live!)

```bash
cd INT252-ReactJS-Study/practice-app
npm install
npm run dev
```

*(CO1: ES6+ & immutability • CO2: JSX & props • CO3: Hooks • CO4: Forms & validation • CO5: Routing & APIs • CO6: Shared state)*
