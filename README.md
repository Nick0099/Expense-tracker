# Expense Tracker

A simple web app for recording, categorizing and reviewing personal and family expenses. Built as a first-semester project for BSc CSIT at Academia International College.

**Live site:** https://expense-tracker.nischalneupane45.workers.dev/
**Repository:** https://github.com/Nick0099/Expense-tracker

## Features

- **Home dashboard:** summary cards (this month, all time, balance across accounts), a donut chart of spending by category, and bar graphs for the last 6 months and for each family member.
- **Add expense popup:** available from every page. Each expense has a description, amount, category, account, family member and date.
- **Categories:** six defaults (Food, Transport, Education, Rent, Shopping, Other) plus your own custom categories.
- **History page:** every expense in a table, newest first, with filters for category, family member and account, and a delete button.
- **Accounts page:** add accounts such as Cash, Bank or eSewa with an opening balance. Balances drop as you spend. You can edit an account's name and opening balance. Adding an account whose name already exists adds the amount to it instead of creating a duplicate.
- **Family page:** add family members, rename them, and see how much each has spent.
- **Login and sign up:** each user has their own separate data. Passwords are stored as SHA-256 hashes.
- **AI buttons (coming soon):** "Auto categories" and "AI cheaper alternative" are placeholders that show a "coming soon" message.
- **Accessible, simple design:** semantic HTML, labelled form fields, flat colors with no gradients, and a layout that works on mobile screens.

## Tech Stack

| Purpose | Tool |
|---|---|
| UI | React |
| Build tool | Vite |
| Page navigation | React Router (`react-router-dom`) |
| Data storage | Browser `localStorage` |
| Password hashing | Web Crypto API (SHA-256) |
| Charts | Custom SVG and CSS components (no chart library) |
| Hosting | Cloudflare, deployed from GitHub |

## Getting Started

### Requirements

- Node.js **20.19 or newer** (22 recommended) and npm
- Git

Check your version with `node -v`. If it is older, install a newer one with [nvm](https://github.com/nvm-sh/nvm): `nvm install 22`.

### Run locally

```bash
git clone https://github.com/Nick0099/Expense-tracker.git
cd Expense-tracker
npm install
npm run dev
```

Open the link that appears in the terminal, usually `http://localhost:5173`.

### Build for production

```bash
npm run build
```

The finished site is created in the `dist` folder.

## How to Use

1. Open the site and click **Create an account**, then sign up with a username (3+ characters) and password (6+ characters).
2. On **Accounts**, add the accounts you use and their opening balances.
3. On **Family**, add the people whose spending you want to track.
4. Click **+ Add expense** in the top bar to record spending.
5. Check **Home** for charts and **History** for the full list and filters.

## Project Structure

```
src/
├── main.jsx                 Vite entry point
├── index.css                All styling
├── App.jsx                  Top bar, routes, footer, login check
├── auth.jsx                 Sign up, log in, log out
├── store.jsx                Shared data: expenses, accounts, members, categories
├── components/
│   ├── AddExpenseModal.jsx  The add expense popup
│   └── Charts.jsx           Donut chart and bar chart
└── pages/
    ├── Home.jsx             Summary cards and charts
    ├── History.jsx          Expense table with filters
    ├── Accounts.jsx         Accounts and balances
    ├── Family.jsx           Family members and totals
    └── Login.jsx            Log in and sign up
```

## How It Works

- **State:** `store.jsx` keeps all data in one React Context, so every page reads and writes the same expenses, accounts, members and categories.
- **Saving:** the store copies its data to `localStorage` after every change. Each user's data is saved under its own key (`expense-tracker-data-<username>`), so users never see each other's data.
- **Balances:** an account's balance is its opening balance minus all expenses paid from it. It is calculated, not stored.
- **Charts:** a helper called `sumBy` adds up amounts by category, month or member in one pass. The donut chart is drawn with SVG circles.
- **Routing:** React Router switches between pages without reloading.

## Deployment (Cloudflare)

1. Push the code to GitHub.
2. In the Cloudflare dashboard, go to **Workers & Pages**, create a project and connect the GitHub repository.
3. Use the build command `npm run build` and the output directory `dist`.
4. Add the environment variable `NODE_VERSION` = `22`.
5. Enable the `workers.dev` address under **Settings, Domains & Routes** to get a public link.

Every push to `main` redeploys the site automatically. Cloudflare detects the Vite project and handles single page app routing on its own, so refreshing a page such as `/history` works. **Do not add a `public/_redirects` file.** It causes an "infinite loop" error and the deploy fails.

## Limitations

- **No backend or database.** Data lives only in the browser it was entered on. It is not shared between devices and is lost if the browser data is cleared.
- **The login is a demonstration.** Anyone with access to the browser can read the stored data, and passwords use unsalted SHA-256, which is not enough for a real application.
- **No delete for accounts or family members** (expenses refer to them), only editing.
- **Not implemented yet:** income tracking, budgets, recurring expenses, data export, and the two AI features.

## Future Work

- Add a backend and database (for example Django with PostgreSQL) so data is shared across devices.
- Replace the demo login with server-side authentication and salted, slow password hashing.
- Build the AI features: cheaper alternative suggestions and automatic categories.
- Add income, monthly budgets, recurring expenses and export to CSV or PDF.
- Add automated tests.

## Contributing (for the group)

- Run `git pull` before you start working and before you push.
- Commit small changes often, with clear messages such as `Add history filters`.
- Work on different files at the same time to avoid merge conflicts, for example one person per page in `src/pages/`.
- Set your own name and email in git so commits show who did what:
  ```bash
  git config --global user.name "Your Name"
  git config --global user.email "you@example.com"
  ```

## Team

Project class, BSc CSIT, 1st semester, Academia International College

- Arnav Napit
- Nischal Neupane
- Yuwan Gansi
- Nirvik Khadka
