# HomeLedger — The Rivera Family Budget

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![make.fun rank](https://make.fun/badge/best-household-budget-site-20261126-1457/huydieu9296/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![make.fun reward](https://make.fun/badge/best-household-budget-site-20261126-1457/huydieu9296/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

A household budget site that runs offline in a web browser, on a desktop and
on a phone, from its own static files. No account, no cloud, no ads — every
figure is stored on the device, in the browser's local storage.

## What it does

- **Dashboard** — money in, money out, what's left, and the savings rate for
  the month; a donut chart of spending by category; a budget watch list that
  warns at 85% and again when a category goes over; the latest activity.
- **Transactions** — add, edit and delete income and expenses by category,
  with a date, a note and an amount; filter by type, category or search text.
- **Budgets** — a monthly budget for each spending category, with a progress
  bar, money left, and an over-budget warning; change any budget and save.
- **Reports** — a six-month income-vs-spending bar chart, the five biggest
  costs of the month, plain-language insights, and a one-click CSV download
  of the month's transactions.

The site opens with sample data for a fictional household, the Rivera family
of four, for November 2026 — add your own entries and they replace the
sample figures everywhere at once. A month picker covers June–November 2026.

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

Or open `app/index.html` through any static file server. Everything the
site loads lives under `app/`; it makes no network request.

## Layout

- `app/index.html` — the single page, header nav and footer
- `app/style.css` — the ledger look, including the phone layout
- `app/data.js` — categories, monthly budgets and the sample transactions
- `app/store.js` — state, localStorage, totals and budgets
- `app/charts.js` — hand-drawn SVG donut and bar charts
- `app/views.js` — one renderer per page
- `app/main.js` — hash routing and every control's behaviour
- `main.ts` — the program that hands the site in (Node 22)
- `screenshots/` — real renders of the site running

## License

MIT — see [LICENSE](LICENSE).
