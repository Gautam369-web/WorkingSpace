# Unit II: Component Design & Styling in React (Bilkul Zero Se!)

> **Is Unit me kya seekhoge?**
> 1. Reusable UI boxes (**Components**) kaise banayein aur data (**Props**) kaise bhejein (Chapter 3)
> 2. **Tailwind CSS** se sundar & mobile-friendly design kaise banayein + **Accessibility** (Chapter 4)
> **Practical:** Practical 3 & Practical 4
> **Course Outcome (CO2):** Build reusable React functional components using JSX and props.

---

# Chapter 3: Component Design (UI Ke Reusable Boxes Banana)

---

## 3.1 Functional Components & Props

**Ye kya hai?**
- **Component** = Ek chhota JS function (naam hamesha **Capital letter** se!) jo screen ka ek tukda return karta hai.
- **Props** = Parent box se Child box ko bheja gaya data (jaise kisi card ka naam aur price!).

**Real-Life Example:**
Ek **Visiting Card Printer** socho! Design (Component) 1 hi hota hai — bas alag-alag logon ka **Naam & Phone (Props)** daal kar 100 alag cards print kar lete ho!

**Chhota Code:**
```jsx
function StudentCard({ name, marks = 0 }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Marks: {marks}</p>
    </div>
  );
}

// Ek hi component ko 2 baar alag data ke saath use kiya!
function App() {
  return (
    <div>
      <StudentCard name="Riya" marks={92} />
      <StudentCard name="Amit" />
    </div>
  );
}
```

**Screen Par Kya Dikhega?**
- **Riya** — Marks: 92
- **Amit** — Marks: 0 *(default value lag gayi!)*

**Golden Rule:** Child component apne `props` ko badal **nahi** sakta! Props sirf upar se neeche (Parent → Child) jaate hain.

---

## 3.2 Component Composition (`children` & Slots)

**Ye kya hai?**
Ek box ke andar **doosra kuch bhi HTML/Component** fit kar dena!

**Real-Life Example:**
Aapne ek **Photo Frame (`<Box>`)** banaya. Ab uske andar kisi din family photo daal do, kisi din warning text, aur kisi din login form!

**Chhota Code:**
```jsx
// Wrapper box (`children` automatic prop hota hai!)
function Box({ children }) {
  return <div style={{ border: "2px solid blue", padding: "12px" }}>{children}</div>;
}

// Use karte waqt tag ke beech jo likhoge wahi `children` ban jayega!
<Box>
  <h3>Hello!</h3>
  <p>Main Box ke andar hoon.</p>
</Box>
```

*(Named Slots: Agar 2–3 alag jagah hon jaise header aur footer, toh `<Page header={<Navbar />} footer={<Footer />} />` ki tarah props me JSX bhej dete hain!)*
*(Reusable Abstraction: Generic `<Button>` bana kar usse `<DangerButton>` banana — React me inheritance ke bajay aise **Composition** use karte hain!)*

---

## 3.3 Conditional Rendering (Shart Ke Hisaab Se Screen Dikhana)

**Ye kya hai?**
Condition true ho toh ek cheez dikhao, false ho toh doosri!

**4 Easy Tareeke:**
```jsx
// 1. Early return (`if`) — best jab page loading ya khali ho!
if (!isLoggedIn) {
  return <p>Pehle login karo!</p>;
}

// 2. Ternary (`? :`) — 2 me se 1 choose karo:
<p>{isOnline ? "Online" : "Offline"}</p>

// 3. `&&` — sirf true hone par dikhao:
{hasNewMsg && <span>New Message!</span>}

// 4. Lookup Object — jab 3 ya zyada options hon:
const colors = { pass: "green", fail: "red", wait: "orange" };
<p style={{ color: colors[status] }}>{status}</p>
```

**Badi Galti Jo Beginners Karte Hain:**
```jsx
const count = 0;
{count && <p>You have messages</p>}     // ❌ Screen par `0` print ho jayega!
{count > 0 && <p>You have messages</p>} // ✅ Bilkul safe! Kuch nahi dikhega
```

---

## 3.4 Lifting State Up (Do Bhaiyon Ko Ek Data Share Karana)

**Real-Life Example:**
Do bhai (`Box A` aur `Box B`) alag-alag room me baithe hain. Agar dono ko ek hi TV channel dekhna hai, toh remote **Papa (Parent)** ke paas rakho! Papa dono ko bata denge ki kaunsa channel chal raha hai!

```jsx
// 1. Child input — apni state nahi rakhta, Papa se leta hai!
function NameBox({ name, onNameChange }) {
  return <input value={name} onChange={(e) => onNameChange(e.target.value)} />;
}

// 2. Papa (Common Parent) — shared state YAHAN rakhi hai!
function ParentApp() {
  const [name, setName] = useState("Riya");

  return (
    <div>
      <NameBox name={name} onNameChange={setName} />
      <p>Hello, {name}!</p> {/* Input badla -> Ye text bhi saath badla! */}
    </div>
  );
}
```
**Bas itna yaad rakho:** Jab 2 sibling components ko same data chahiye → data ko unke nearest **Parent** me upar utha (lift) do!

---

## 3.5 Component Responsibility Boundaries (Code Saaf Rakhna)

Ek hi file me 300 lines mat likho! Kaam baant do:
1. **UI (Presentational) Component:** Sirf props lekar sundar box dikhaye (jaise `<StudentCard />`).
2. **Logic / Feature Component:** Data lana, buttons handle karna, aur state rakhna (jaise `<StudentDashboard />`).

---

# Chapter 4: Styling in React (Website Ko Sundar Banana)

---

## 4.1 React Me Design (CSS) Lagane Ke 5 Tareeke

| Tareeka | Simple Matlab | Best Kab? |
| :--- | :--- | :--- |
| **Plain CSS (`App.css`)** | Normal `.css` file import karo | Chhota app (par class naam takra sakte hain!) |
| **CSS Modules (`Box.module.css`)** | Class naam sirf usi component me kaam karta hai | Medium apps (no clash!) |
| **Inline Style (`style={{ color: "red" }}`)** | JS object seedha tag par | Jab width/color number dynamically badle (e.g., progress bar) |
| **CSS-in-JS (Styled Components)** | JS file ke andar CSS likhna | Older projects (thoda slow overhead) |
| **Tailwind CSS** | Chhote ready-made classes seedha `className` me | **Modern apps (Sabse fast & popular!)** |

---

## 4.2 Tailwind CSS & Utility-First (Shortcut Design!)

**Real-Life Example:**
Alag CSS file me jaakar `.blueButton { background: blue; color: white; padding: 8px; }` likhne ke bajay seedha button par chhote stickers (utility classes) chipka do:

```jsx
<button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
  Save
</button>
```

**Common Stickers (Yaad Ho Jayenge Turant!):**
- `p-4` = andar ki jagah (padding) | `m-4` = bahar ki jagah (margin)
- `flex items-center justify-between` = cheezein 1 line me barabar gap se rakho
- `text-xl font-bold` = bada mota text
- `bg-blue-600 text-white` = neela background, safed text
- `rounded-lg shadow-sm border` = gol kone, halka shadow, border

**Vite Setup:** `npm install -D tailwindcss @tailwindcss/vite` → `vite.config.js` me `tailwindcss()` add karo → `index.css` me `@import "tailwindcss";` likho!

---

## 4.3 Responsive Design (Mobile + Tablet + Laptop Sab Par Sundar!)

Tailwind **Mobile-First** hota hai (pehle phone ke liye likho, phir badi screen ke liye prefix lagao):
- Bina prefix = **Mobile** (sabse chhoti screen)
- `md:` = **Tablet** (768px+)
- `lg:` = **Laptop** (1024px+)

```jsx
{/* Mobile me 1 column, Tablet me 2, Laptop me 3! */}
<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
  <Card />
  <Card />
  <Card />
</div>
```

---

## 4.4 Reusable UI Styling Pattern (Button Variants)

Agar blue, red, aur outline buttons chahiye, toh 3 alag components mat banao — 1 `<Button>` banao:
```jsx
function Button({ color = "blue", children }) {
  const styles = {
    blue: "bg-blue-600 text-white",
    red: "bg-red-600 text-white",
  };
  return <button className={`px-4 py-2 rounded-lg ${styles[color]}`}>{children}</button>;
}

// Use:
<Button color="blue">Save</Button>
<Button color="red">Delete</Button>
```

---

## 4.5 Accessibility (a11y) & Semantic HTML (Sabke Liye Website!)

Kuch users mouse nahi sirf keyboard (`Tab`, `Enter`) use karte hain, aur kuch users screen-reader (jo page bol kar sunata hai) use karte hain.

**Bas Ye 4 Golden Habits Apnao:**
1. Click ke liye `<div onClick>` **nahi**, asli **`<button>`** use karo!
2. Sahi HTML tags use karo (**Semantic HTML**): `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.
3. Har image par clear **`alt="Student chart"`** likho.
4. Sirf icon (jaise ❌) wale button par **`aria-label="Close"`** likho taaki screen-reader bol sake!

---

## Self-Test (Check Karo Kitna Samajh Aaya!)

1. **Q1:** `function card()` likhne se React component kaam karega kya? Kyun?
2. **Q2:** Do sibling boxes ko ek hi search text share karna hai — `useState` kahan rakhein?
3. **Q3:** `className="grid-cols-1 md:grid-cols-2"` me phone par kitne columns dikhenge?

<details>
<summary>Click karke Answer Dekho</summary>

1. **Nahi!** Component naam hamesha **Capital letter** se shuru hona chahiye (`function Card()`).
2. Unke **common Parent** component me (Lifting State Up)!
3. **1 column** (kyunki `md:` sirf 768px+ screens par lagta hai).

</details>

---

## Exam / Viva Quick Answers

1. **What are Props?** — Read-only inputs passed from parent to child components to make components reusable.
2. **What is the `children` prop?** — A built-in prop containing whatever JSX is placed between a component's opening and closing tags (`<Card>...</Card>`).
3. **What is Lifting State Up?** — Moving shared state up to the closest common parent so sibling components stay synchronized via props.
4. **Why use `<button>` instead of `<div onClick>`?** — `<button>` has built-in keyboard focus (`Tab`), `Enter`/`Space` activation, and screen-reader accessibility.
