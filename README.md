# Expense Tracker

A private budgeting tool for recording income and expenses, organising them by category and month, and understanding where the money went.

Built as the third-year mid-semester project for the course **Proiectarea Aplicațiilor Web** with React, Vite, React Router and Material UI.

## Purpose

Many people do not know where their monthly money goes. Bank apps list payments but rarely give a simple overview by category and month. This app lets a user record transactions manually and explains spending through totals, filters and a monthly summary.

It does **not** connect to a bank and does **not** give financial advice — it only explains the data the user records.

## Main features

- **Dashboard** — balance, total income, total spending and the five latest transactions.
- **Transactions** — table of all transactions (newest first) with links to each transaction.
- **Add, edit and delete** transactions with a validated form; deleting asks for confirmation.
- **Filters** — by month, category, type and search text (description or note), with a result counter.
- **Transaction details** — full information for one transaction, plus edit and delete.
- **Monthly summary** — income, spending and balance for a selected month, and spending per category with progress bars and percentages.
- **Persistence** — data is saved in the browser's localStorage and survives page reloads.
- **Demo data** — 15 example transactions are loaded on first launch.
- **Edge states** — empty states, "no results" for filters, "transaction not found", a not-found page, success messages, and a warning when saved data is corrupted.
- **Responsive and accessible** — works on desktop and mobile, with visible labels, keyboard navigation, semantic headings and page titles.

## Tech stack

| Tool | Purpose |
| --- | --- |
| React 19 | User interface and state |
| Vite 8 | Development server and production build |
| React Router 8 | Client-side routes |
| Material UI 9 | Components, theme and responsive layout |
| Oxlint | Linting, including the rules of hooks |

## Setup

Requirements: **Node.js 22.22 or newer** and npm.

```bash
git clone https://github.com/HStefan340/ExpenseTracker.git
cd ExpenseTracker
npm install
npm run dev
```

Then open the local address printed in the terminal (normally `http://localhost:5173`).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the source code with Oxlint |

## Data source

- **No public API and no backend** are used.
- **Bundled JSON (read-only):**
  - `src/data/categories.json` — expense and income categories.
  - `src/data/seedTransactions.json` — demo transactions (October–December 2026).
- **localStorage** (key `expense-tracker:transactions`) stores every transaction the user adds, edits or deletes.
- On first launch, or if the saved data cannot be read, the demo transactions are loaded.

To restore the demo data, run this in the browser console and reload:

```js
localStorage.removeItem('expense-tracker:transactions');
```

## Project structure

```text
src/
  components/   reusable UI (layout, table, form, filters, cards, dialogs)
  pages/        one component per route
  context/      transactions context and provider
  reducers/     transactions reducer (add, update, delete)
  hooks/        useLocalStorage, useTransactions
  utils/        finance helpers and form validation
  data/         bundled JSON (categories, demo transactions)
  theme.js      Material UI theme
docs/
  plan.md       project plan, decisions and completion evidence
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Dashboard |
| `/transactions` | Transactions table, filters and add dialog |
| `/transactions/:id` | Transaction details, edit and delete |
| `/summary` | Monthly summary |
| `*` | Not-found page |

## Known limitations

- Data is stored only in the current browser. It is not synchronised between devices and is lost if the browser's site data is cleared.
- One currency only (RON). Amounts use a dot as the decimal separator (for example `45.50`).
- No budgets, recurring transactions, bank import or data export.
- When the mobile navigation menu opens, Chrome may log a "Blocked aria-hidden" warning. It comes from the timing of Material UI's modal focus handling and does not affect navigation, focus or the menu itself.
- The demo data uses fixed dates (October–December 2026).

## Documentation

The original plan, decisions made during development and completion evidence are in [docs/plan.md](docs/plan.md).
