# Unit VI: Global State, Debugging & App Online Karna!

> **Is Unit me kya seekhoge?**
> 1. Poore app me shared data (**Context API**, **Redux Toolkit**, **Zustand**) kaise share karein (Chapter 11)
> 2. Bugs kaise dhoondhein (**React DevTools**) aur website ko **internet par live** kaise dalein (Chapter 12)
> **Practical:** Practical 14
> **Course Outcome (CO6):** Use shared state management techniques in React applications.

---

# Chapter 11: Global State Management

---

## 11.1 Problem Kya Hai? (Prop Drilling)

Socho user ka naam `App` ke paas hai, aur usse dikhana hai bahut andar baithe `<UserAvatar />` me!
Agar aap `App → Layout → Header → Navbar → UserAvatar` har beech wale box se prop pass karoge (jabki unhe user naam ka koi kaam nahi!), toh code messy ho jata hai — isse **Prop Drilling** kehte hain!

```text
App (has user) ──► Layout ──► Header ──► UserAvatar (needs user!)
```

---

## 11.2 Solution 1: Context API (Wi-Fi Router!)

**Real-Life Example:**
Har kamre me wire (`props`) kheenchne ke bajay ek **Wi-Fi Router (`Provider`)** upar laga do — jisko data chahiye, wo seedha **`useContext()`** se pakad le!

```jsx
import { createContext, useContext, useState } from "react";

// 1. Router banao
const ThemeContext = createContext(null);

// 2. Upar wrap karke signal bhejo
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Kahin bhi neeche seedha padho!
function ThemeButton() {
  const { theme, toggle } = useContext(ThemeContext);
  return <button onClick={toggle}>Mode: {theme}</button>;
}
```
**Kab use karein?** Jab data dheere-dheere badalta ho (Theme, Language, Logged-in User). *(Tez badalne wale data se sab consumers re-render ho jate hain!)*

---

## 11.3 Solution 2: Redux Toolkit / RTK (Bade Teams Ka Bank Locker!)

Jab company app bahut badi ho, toh **Redux Toolkit** strict aur saaf rules deta hai!

**3 Simple Words Samjho:**
- **Store:** Poori app ka main bank locker.
- **Slice:** Locker ka ek chhota drawer (jaise `cartSlice`, `userSlice`).
- **Action / Dispatch:** Change karne ki request bhejna (`dispatch(addItem(book))`).
- **Selector (`useSelector`):** Locker se sirf apni zaroorat ki cheez nikaal kar dekhna!

```js
// 1. Slice banao (src/store/cartSlice.js)
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addItem: (state, action) => {
      // Immer library andar-hi-andar isse safe immutable copy bana deti hai!
      state.items.push(action.payload);
    },
  },
});

export const { addItem } = cartSlice.actions;
export default cartSlice.reducer;
```

```js
// 2. Store banao (src/store/store.js)
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

export const store = configureStore({
  reducer: { cart: cartReducer },
});
```

```jsx
// 3. Use karo:
const items = useSelector((state) => state.cart.items);
const dispatch = useDispatch();
// Button click: dispatch(addItem({ id: 1, name: "Book" }))
```
*(API calls Redux me **`createAsyncThunk`** se hoti hain, jo khud 3 states deta hai: `pending`, `fulfilled`, `rejected`!)*

---

## 11.4 Solution 3: Zustand (Sabse Aasaan Global Store!)

**Real-Life Example:** Redux se 10x chhota! Na `<Provider>` lagao, na dispatch likho — bas 5 lines me store ready!

```bash
npm install zustand
```

```js
import { create } from "zustand";

// Store banao
const useCartStore = create((set) => ({
  count: 0,
  add: () => set((state) => ({ count: state.count + 1 })),
}));

// Kisi bhi component me seedha use karo! (Sirf `count` badle tabhi re-render!)
function CartBadge() {
  const count = useCartStore((state) => state.count);
  const add = useCartStore((state) => state.add);
  return <button onClick={add}>Cart: {count}</button>;
}
```

---

## 11.5 Kaunsa Tool Kab Use Karein? (Cheat Sheet!)

| Situation | Best Tool |
| :--- | :--- |
| Sirf 1 page / box ka data (input, popup) | **`useState`** |
| Poore app ka slow data (Theme, Language, Login User) | **`Context API`** |
| Poore app ka fast / shared data (Cart, Player) | **`Zustand`** *(easy!)* ya **`Redux Toolkit`** *(big teams!)* |
| Internet API / Database se aaya data | **`React Query`** |

---

# Chapter 12: Debugging & Production Deployment

---

## 12.1 Bugs Kaise Pakdein? (Debugging & React DevTools)

1. **`<StrictMode>`:** Dev mode me code 2 baar run karke galtiyan jaldi dikhata hai.
2. **Breakpoints:** Chrome DevTools → **Sources** tab me line number click karo aur variables live dekho (har jagah `console.log` lagane se better!).
3. **React Developer Tools (Browser Extension — FREE):**
   - **Components tab:** Poora component tree, `props`, aur `state` live dekho/badlo!
   - **Profiler tab:** Record dabao, app chalao → batata hai kaunsa component **slow** hai aur **"Why did this render?"**!

---

## 12.2 Performance Issues (App Slow Kyun Hoti Hai?)

1. Har render par naya inline function/object prop dena (fix: `useCallback` / `useMemo`).
2. List me `key={item.id}` na lagana (ya `index` lagana).
3. Heavy chart/PDF code shuru me load karna (fix: `React.lazy()`).
4. Ek giant Context me sab daal dena (fix: Context tod do ya Zustand use karo!).

---

## 12.3 Build Optimization (`npm run build`)

```bash
npm run lint     # Galtiyan check karo
npm run build    # Chhota, fast final `dist/` folder banata hai!
npm run preview  # Final build ko apne laptop par test karo!
```
**Build kya karta hai?**
- **Minification:** Extra spaces hata kar file chhota karta hai.
- **Tree-Shaking:** Jo code use hi nahi hua, usse final file se hata deta hai!
- **Hashing:** File naam me random hash (`index-a4f9.js`) lagata hai taaki update ke baad browser naya code hi load kare.

---

## 12.4 Environment Variables (`.env.local` & `VITE_`)

API links ya app title ko code me hardcode mat karo — `.env.local` me rakho:

```env
VITE_API_URL=https://api.example.com
VITE_APP_NAME=INT252 App
```
Code me aise padho:
```js
const url = import.meta.env.VITE_API_URL;
```
> **DANGER:** React Vite code **poora user ke browser me chalta hai!** Kabhi bhi **secret password ya private API key** `VITE_` me mat rakho — koi bhi `F12` dabakar dekh lega!

---

## 12.5 Website Online Kaise Dalein? (Deployment Platforms)

1. Apna code **GitHub** par push karo.
2. **Vercel**, **Netlify**, ya **Cloudflare Pages** par login karke GitHub repo select karo → automatically `npm run build` chalke live link mil jayega!

**Zaroori SPA Refresh Trick (404 se bachne ke liye!):**
Live site par agar user `https://mysite.com/courses/42` khol kar **Refresh (`F5`)** kare, toh host server 404 de sakta hai (kyunki `dist/` me sirf 1 `index.html` hai!).
Isse fix karne ke liye **rewrite rule** lagao:
- **Vercel (`vercel.json`):** `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
- **Netlify (`public/_redirects`):** `/* /index.html 200`

---

## Self-Test (Check Karo Kitna Samajh Aaya!)

1. **Q1:** Prop Drilling ka simple matlab kya hai?
2. **Q2:** Vite me `.env` variable ka naam kis letters se shuru hona zaroori hai?
3. **Q3:** Live site par `/dashboard/settings` refresh karne par 404 aaye toh kya add karein?

<details>
<summary>Click karke Answer Dekho</summary>

1. Beech ke bina-kaam ke components se props guzar kar bahut neeche wale child tak bhejna!
2. **`VITE_`** (aur read karte hain `import.meta.env.VITE_...` se!).
3. **SPA Fallback Rewrite** (`/* -> /index.html 200`) taaki React Router URL sambhal sake!

</details>

---

## Exam / Viva Quick Answers

1. **Context API vs Redux Toolkit vs Zustand?** — Context is built-in for slow global values; Zustand is lightweight with selectors and no Provider; Redux Toolkit provides strict slice architecture + `createAsyncThunk` for large apps.
2. **How does Redux Toolkit allow `state.items.push(...)`?** — Using **Immer** under the hood, which turns draft updates into safe immutable copies.
3. **What does React DevTools Profiler show?** — Render timing flamegraphs and why each component re-rendered.
4. **Why never store secrets in `VITE_` env variables?** — Vite embeds `VITE_` variables directly into the public browser JavaScript bundle.
