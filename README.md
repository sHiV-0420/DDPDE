# DDPDE — Data-Driven Product Decision Engine

A fully interactive React dashboard for product analytics. Upload a CSV and watch every page — Dashboard, Analytics, AI Recommendations, Compare, Export — re-derive its metrics from your real data.

## Features

- **Login → Dashboard → Upload → Analytics → AI Recommendations → Compare → Export → Settings** — 8 connected pages
- **Live CSV ingestion** — drag-drop or click; the parser infers column types, detects categorical/numeric dimensions, and recomputes every chart
- **Smart column detection** — works even if your CSV lacks `user_id`, `feature_name`, etc. (e.g. uploads a BMW sales CSV → auto-picks `Model` as the feature dimension)
- **Dark / light themes** — toggle in the sidebar
- **Real interactive filters** on Compare (period, category, search, sort, % vs absolute)
- **Working report generator** on Export with live preview

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm run preview
```

The built site lands in `dist/`.

## Deploy to Vercel

### Option 1 — Vercel CLI

```bash
npm install -g vercel
vercel
```

Accept the defaults. Vercel auto-detects Vite from `vercel.json` and `package.json`.

### Option 2 — GitHub + Vercel dashboard

1. Push this folder to a new GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<you>/ddpde-app.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel will detect the Vite preset automatically. Click **Deploy**.

That's it — no environment variables needed.

## Project structure

```
ddpde-app/
├── index.html              # Vite entry HTML
├── package.json            # Dependencies & scripts
├── vite.config.js          # Vite config
├── vercel.json             # Vercel deployment config (SPA rewrites, caching)
├── .gitignore
├── README.md
├── public/
│   └── favicon.svg         # Logo favicon
└── src/
    ├── main.jsx            # React entry point
    └── App.jsx             # Entire application (single-file)
```

## Tech stack

- **React 18** — UI
- **Vite 5** — build tool
- **Recharts** — charts
- **Lucide React** — icons
- No CSS framework — all styling is inline using a theme object

## CSV format

The app accepts any CSV. The smarter the columns, the better the insights:

| Column name | Examples | What it powers |
|---|---|---|
| `user_id` / `customer_id` | `user_1001` | Unique user count, DAU, segment sizes |
| `event_date` / `date` / `timestamp` | `2024-05-01` | Performance over time, feature usage by month |
| `feature_name` / `feature` / `event` / `action` | `Smart Search` | Feature adoption bars, top features table |
| `revenue` / `amount` / `price` / `sales` | `49.99` | KPI revenue, conversion rate, ARPU |
| `churn_flag` / `churn` | `0` or `1` | Churn rate KPI, retention recs |
| `segment` / `tier` / `plan` / `user_type` | `Premium` | User segments donut |

If a column is missing, the app auto-detects the next best fit (e.g. picks `Model` from a BMW CSV when no `feature_name` exists).

## License

MIT
