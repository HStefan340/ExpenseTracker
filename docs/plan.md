# Expense Tracker — Project Plan

> This plan was written before implementation. Changes made during development
> are appended in section 11 instead of rewriting the original plan.

## 1. Initial idea

**Problem.** People often do not know where their monthly money goes. Bank
apps show a list of payments but rarely a simple overview by category and month.

**Intended users.** Anyone who wants to record income and expenses manually and
understand their spending, on desktop or phone.

**Goals.**

- Record income and expense transactions quickly.
- See the current balance, total income, total spending and totals per category.
- Inspect any month and see where the money went.

**Why this idea was selected.** I wanted a simple way to see where a monthly
budget goes, without the complexity of banking or budgeting apps. The project
also fits the course topics well: forms with numeric validation, array
transformations, derived totals, tables and localStorage.

**Explicitly not a goal.** No bank integration and no financial advice — the app
only explains recorded data.

## 2. Scope

### Must-have

- Add, edit and delete income and expense transactions.
- Filter transactions by month, category, type and search text.
- Calculate balance, total income, total spending and category totals.
- Monthly summary page with spending per category.
- Transaction detail page.
- Data saved in localStorage; demo data from bundled JSON on first launch.
- Responsive Material UI interface with a custom theme.
- Not-found page for unknown routes and unknown transaction IDs.

### Optional (only if time permits)

- "Reset to demo data" button.
- Sort the transactions table by date or amount.
- Compare a month with the previous month.

### Deliberately left out

- Bank integration, authentication, multiple users, backend.
- Multiple currencies (all amounts are in RON).
- Budgets, recurring transactions, financial advice.
- Chart libraries (Material UI cards and progress bars are enough).

## 3. User journey

1. The user opens the app and sees the **Dashboard**: balance, total income,
   total spending and the latest transactions (demo data on first launch).
2. The user goes to **Transactions**, opens the "Add transaction" dialog,
   fills in type, amount, category, date and description, and saves.
   Invalid input shows an error message next to the field.
3. The new transaction appears in the table and the totals update immediately.
4. The user filters the table by month, category, type or search text.
5. The user opens a transaction to see its **detail page**, edits it or deletes it
   (deleting asks for confirmation).
6. The user opens the **Monthly summary**, selects a month and sees income,
   spending, balance and spending per category.
7. After closing and reopening the browser, all data is still there.

## 4. Application structure

### Routes

| Route | Page | Responsibility |
| --- | --- | --- |
| `/` | DashboardPage | Balance, totals, latest 5 transactions |
| `/transactions` | TransactionsPage | Filters, transactions table, add dialog |
| `/transactions/:id` | TransactionDetailPage | Show one transaction, edit, delete |
| `/summary` | SummaryPage | Month selector, monthly totals, spending per category |
| `*` | NotFoundPage | Message and link back to the dashboard |

### Reusable components

| Component | Responsibility | Main props |
| --- | --- | --- |
| Layout / NavBar | App bar with navigation, page container | – |
| SummaryCard | Shows one labelled amount | `title`, `amount`, `color` |
| TransactionTable | Table of transactions with links to details | `transactions` |
| TransactionFilters | Month, category, type and search inputs | `filters`, `onChange` |
| TransactionForm | Controlled form with validation (add and edit) | `initialValues`, `onSubmit`, `onCancel` |
| CategoryBreakdown | Spending per category with progress bars | `categoryTotals`, `total` |
| ConfirmDialog | Confirmation before deleting | `open`, `onConfirm`, `onClose` |
| EmptyState | Message when there is nothing to show | `message`, `action` |

### Shared state

- `TransactionsContext` provides the transactions list and the actions
  (add, update, delete) to every page.
- The list is managed by `transactionsReducer` with the actions
  `ADD_TRANSACTION`, `UPDATE_TRANSACTION`, `DELETE_TRANSACTION`.
- The list is saved with the custom Hook `useLocalStorage`.
- Filters and form values are local state of the page or form that uses them.
- Totals are **derived during rendering** and never stored in state.

### Folder structure

```text
src/
  components/   reusable UI components
  pages/        one component per route
  context/      TransactionsContext
  reducers/     transactionsReducer
  hooks/        useLocalStorage
  utils/        finance helpers (totals, grouping, filtering, formatting), validation
  data/         categories.json, seedTransactions.json
  theme.js      Material UI theme
  App.jsx       routes
  main.jsx      entry point, providers
```

## 5. Data model

### Transaction

| Field | Type | Rules |
| --- | --- | --- |
| `id` | string | Unique, generated with `crypto.randomUUID()` |
| `type` | `"income"` or `"expense"` | Required |
| `amount` | number | Required, greater than 0, at most 1,000,000, max 2 decimals (RON) |
| `category` | string | Required, must be a category ID of the same type |
| `date` | string `YYYY-MM-DD` | Required, valid date, not in the future |
| `description` | string | Required, 2–60 characters after trimming |
| `note` | string | Optional, max 200 characters |

Example:

```json
{
  "id": "b3f1c2a4-7d2e-4c1a-9f3b-1a2b3c4d5e6f",
  "type": "expense",
  "amount": 45.5,
  "category": "food",
  "date": "2026-11-28",
  "description": "Groceries",
  "note": "Weekly shopping"
}
```

### Category (read-only, bundled JSON)

| Field | Type | Example |
| --- | --- | --- |
| `id` | string | `"food"` |
| `name` | string | `"Food"` |
| `type` | `"income"` or `"expense"` | `"expense"` |

Expense categories: Food, Transport, Housing, Utilities, Entertainment, Health,
Shopping, Other. Income categories: Salary, Scholarship, Freelance, Gift, Other.

### Relationships

- Each transaction references one category through `category` (category `id`).
- The category type must match the transaction type.
- Month grouping uses the first 7 characters of `date` (`YYYY-MM`).

## 6. Data source

- **No public API** is used.
- **Bundled JSON** (read-only): `src/data/categories.json` and
  `src/data/seedTransactions.json` (about 15 demo transactions over 3 months).
- **localStorage** (key `expense-tracker:transactions`) stores the transactions
  the user creates, edits or deletes.
- **First launch:** if the key does not exist, the demo transactions are loaded.

### States

| State | Where | Behaviour |
| --- | --- | --- |
| Loading | – | Not needed: localStorage is read synchronously at start-up |
| Empty | Dashboard, Transactions, Summary | No transactions, no filter results, or a month without data → message + action |
| Success | After add / edit / delete | Snackbar confirmation |
| Error | Form | Validation message under each invalid field |
| Error | `/transactions/:id` with unknown ID | "Transaction not found" + link back |
| Error | Corrupted localStorage data | Fall back to demo data and show a warning |
| Error | Unknown route | NotFoundPage |

## 7. Interface plan

### Wireframes

Dashboard (`/`)

```text
+--------------------------------------------------+
| Expense Tracker   Dashboard  Transactions  Summary|
+--------------------------------------------------+
| [ Balance ]   [ Total income ]   [ Total spent ]  |
|                                                  |
| Latest transactions                              |
| date | description | category | amount           |
| ...                                              |
| [ View all transactions ]                        |
+--------------------------------------------------+
```

Transactions (`/transactions`)

```text
+--------------------------------------------------+
| Month [v]  Category [v]  Type [v]  Search [____]  |
|                              [ + Add transaction ]|
| date | description | category | type | amount     |
| ...  (click a row -> detail page)                |
+--------------------------------------------------+
```

Transaction detail (`/transactions/:id`)

```text
+--------------------------------------------------+
| < Back                                           |
| Groceries                     - 45.50 RON         |
| Category: Food   Date: 2026-11-28   Note: ...     |
| [ Edit ]  [ Delete ]                             |
+--------------------------------------------------+
```

Monthly summary (`/summary`)

```text
+--------------------------------------------------+
| Month [ November 2026 v ]                        |
| [ Income ]   [ Spending ]   [ Balance ]          |
| Spending by category                             |
| Food       ████████░░  450.00 RON  (38%)         |
| Transport  ████░░░░░░  210.00 RON  (18%)         |
+--------------------------------------------------+
```

### Responsive decisions

- Summary cards: 3 per row on desktop, stacked on mobile (MUI `Grid`).
- Filters wrap onto several lines on small screens.
- The table scrolls horizontally on small screens (`TableContainer`).
- On mobile the navigation collapses into a menu button.

### Planned Material UI components

`AppBar`, `Toolbar`, `Container`, `Grid`, `Card`, `Typography`, `Table`,
`TableContainer`, `TextField` (including `select`), `MenuItem`,
`ToggleButtonGroup`, `Button`, `IconButton`, `Dialog`, `Snackbar`, `Alert`,
`LinearProgress`, `Chip`.

### Theme

Custom theme created with `createTheme`: primary colour for navigation,
green (success) for income, red (error) for expenses.

## 8. Accessibility plan

- **Keyboard:** every action (navigation, filters, dialogs, edit, delete) works
  with Tab, Enter, Space and Escape; table rows link to details with real links.
- **Labels:** every input has a visible label (`TextField label`);
  icon-only buttons have an `aria-label`.
- **Headings:** one `h1` per page, then `h2` for sections, in order.
- **Colour contrast:** theme colours checked for sufficient contrast;
  income/expense is shown with a sign (+/−) and text, not colour alone.
- **Alternative text:** decorative icons are hidden from screen readers;
  meaningful images (if any) have `alt` text.
- **Validation feedback:** error messages appear under the field
  (`helperText`) and the field is marked invalid (`error`), so they are announced.

## 9. Testing plan

### Main user journeys

- Add an expense and an income → table, dashboard and summary update.
- Edit a transaction → changes appear everywhere.
- Delete a transaction (with confirmation) → it disappears and totals update.
- Reload the page → data is still there.

### Edge cases

- Amount empty, 0, negative, text, more than 2 decimals, too large → error.
- Description empty or only spaces → error.
- Future date → error.
- Changing type resets an incompatible category.
- Filters with no results → empty state.
- Month with no transactions in the summary → empty state.
- `/transactions/does-not-exist` → "Transaction not found".
- `/random-page` → NotFoundPage.
- Corrupted localStorage value → demo data + warning, no crash.

### Logic to check

- Balance = total income − total spending.
- Category totals add up to total spending for the selected month.
- Amounts are shown with 2 decimals in RON.
- `npm run build` completes and the console has no errors.

## 10. Task breakdown (about 24 hours)

| # | Task | Estimate |
| --- | --- | --- |
| 1 | Project setup, plan, remove starter files | 2 h |
| 2 | Install React Router and Material UI, theme, layout, 5 routes | 2 h |
| 3 | Data files, `useLocalStorage`, reducer, Context | 3 h |
| 4 | Transactions table + transaction detail page | 3 h |
| 5 | Transaction form with validation (add dialog, edit) + delete | 4 h |
| 6 | Filters (month, category, type, search) | 2 h |
| 7 | Dashboard totals + monthly summary with category breakdown | 3 h |
| 8 | Empty, success and error states, not-found handling | 1.5 h |
| 9 | Responsive and accessibility pass | 1.5 h |
| 10 | Testing, README, screenshots, plan update | 2 h |

## 11. Changes during development

| # | Change compared to the plan | Reason |
| --- | --- | --- |
| 1 | Navigation is a side menu (`Drawer`) instead of links in the top bar; on mobile it opens from a menu button. | Follows the responsive AppBar + Drawer pattern from the Material UI tutorial and keeps all pages one click away on desktop. |
| 2 | Transactions use the reducer function through the setter of `useLocalStorage` (`dispatch` → `setTransactions(current => transactionsReducer(current, action))`) instead of the `useReducer` Hook. | `useReducer` keeps state only in memory; this way the reducer still defines every change and the custom Hook saves the result. |
| 3 | The context is split into `TransactionsContext.js`, `TransactionsProvider.jsx` and the Hook `hooks/useTransactions.js`. | The Oxlint rule `react/only-export-components` requires `.jsx` files to export only components (needed for Fast Refresh). |
| 4 | Validation rules and the form-to-data conversion live in `utils/validation.js`. | The add and edit forms share the same rules, and the rules can be tested on their own. |
| 5 | The theme background was changed from `#f5f7fa` to `#eef1f5`. | The first colour was too close to white to distinguish the white cards. |
| 6 | Deleting a transaction returns to Transactions and shows the message there, using React Router navigation state. | The detail page of a deleted transaction no longer exists, so the message has to be shown on the next page. |
| 7 | `useLocalStorage` accepts an optional validation function; the provider checks that saved data is a list of transactions. | Testing showed that valid JSON with the wrong shape (for example `{"x":1}`) crashed the app; now it falls back to the demo data with a warning. |
| 8 | Added `minWidth: 0` to the main content area. | Responsive testing showed that the table made the whole page wider than a phone screen; now only the table scrolls horizontally. |
| 9 | Each route sets its own browser tab title (for example "Transactions \| Expense Tracker"). | Accessibility: unique page titles help screen-reader users and users with many tabs. |
| 10 | Transactions with the same date are shown with the most recently added first. | Testing showed that a new transaction could appear below an older one from the same day. |
| 11 | The optional features (reset button, table sorting, month comparison) were not implemented. | The available time was used for the must-have features, edge states and testing. The demo data can still be restored from the browser console (see README). |
| 12 | The visual design was modernised after the first screenshots: indigo primary colour, white app bar, outlined cards with soft shadows, uppercase table headers, rounded navigation items, a logo and icons on the summary cards. | The first version looked like default Material Design. The change was made mostly in `theme.js` (component defaults), so the application logic did not change. |

## 12. Completion evidence

### Desktop

![Dashboard with balance, income, spending and latest transactions](screenshots/desktop-dashboard.png)

![Transactions table with filters](screenshots/desktop-transactions.png)

![Transactions filtered by search text, month, type and category](screenshots/desktop-filters.png)

![Add transaction dialog](screenshots/desktop-add-dialog.png)

![Transaction details with edit and delete buttons](screenshots/desktop-transaction-detail.png)

![Edit transaction form](screenshots/desktop-edit-transaction.png)

![Monthly summary with spending by category](screenshots/desktop-summary.png)

### Mobile

![Dashboard on mobile](screenshots/mobile-dashboard.png)

![Navigation menu open on mobile](screenshots/mobile-menu.png)

![Transactions and filters on mobile](screenshots/mobile-transactions.png)

![Add transaction dialog on mobile](screenshots/mobile-add-dialog.png)

![Transaction details on mobile](screenshots/mobile-transaction-detail.png)

![Edit transaction form on mobile](screenshots/mobile-edit-transaction.png)

![Monthly summary on mobile](screenshots/mobile-summary.png)

### Plan compared with the final result

| Planned (must-have) | Final result |
| --- | --- |
| Add, edit and delete income and expense transactions | Done — validated form in a dialog (add) and on the detail page (edit); delete with confirmation |
| Filter by month, category, type and search text | Done — with a result counter and a "no results" state |
| Balance, total income, total spending, category totals | Done — derived during rendering on the dashboard and the monthly summary |
| Monthly summary page | Done — month selector, totals and spending per category with progress bars |
| Transaction detail page | Done — including a "Transaction not found" state |
| localStorage with demo data on first launch | Done — plus recovery from corrupted data with a warning |
| Responsive Material UI interface with a custom theme | Done — tested on desktop and at 375 px width |
| Not-found page | Done — inside the layout, with a link back to the dashboard |

All five planned routes, the custom Hook `useLocalStorage`, the shared transactions context and the reducer were implemented as planned. The main differences are listed in section 11. Final checks: `npm run lint` reports 0 warnings and 0 errors, and `npm run build` completes successfully.
