# Chapter 0: How React Works (1-Minute Visual Guide)

```mermaid
flowchart LR
  D["Data (State)"] --> R["React"]
  R --> UI["Screen (UI)"]
  UI -- "User Click" --> D
```

**EN:** Change the **data**, React updates the **screen** automatically.
**Hinglish:** Sirf **data** badlo — **screen** React khud update karega!

## Old JS vs React

| Plain HTML + JS | React |
| :--- | :--- |
| Find tag, edit text, hide box manually | Write `UI = data` once |
| Messy & buggy in big apps | Clean, fast, reusable |

## 7 Words = Whole Course

| Word | EN (5 words) | Hinglish (1 line) |
| :--- | :--- | :--- |
| **DOM** | Browser's HTML element tree | Screen ka skeleton map |
| **Component** | Small reusable UI block | Lego block (`Card`, `Button`) |
| **Props** | Data sent Parent → Child | Gift / input slip |
| **State** | Component's own memory | Badalne wala data |
| **Re-render** | Recalculate UI on change | Screen refresh check |
| **SPA** | 1 HTML page, no reloads | App jaisa smooth switch |
| **Hook (`use...`)** | Built-in React helper power | Ready-made React power |

> **Next:** [Unit I — JS & React Start](./unit-01-javascript-and-react-fundamentals.md)
