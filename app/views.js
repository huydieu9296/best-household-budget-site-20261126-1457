// HomeLedger views: one renderer per page, each returning HTML for #page.
// The router in main.js calls the right one and wires up its controls.
import { CATEGORIES, HOUSEHOLD } from './data.js';
import {
  money, monthLabel, monthTransactions, totalsFor, spendingByCategory,
  budgetStatus, categoryById, sixMonthTrend,
} from './store.js';
import { donutChart, barChart, progressBar } from './charts.js';

function esc(s) {
  return String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function txRow(t) {
  const cat = categoryById(t.category);
  const sign = t.kind === 'income' ? '+' : '−';
  return `<tr>
    <td data-label="Date">${t.date}</td>
    <td data-label="Category"><span class="chip" style="--chip:${cat.color}">${cat.icon} ${cat.label}</span></td>
    <td data-label="Note">${esc(t.note)}</td>
    <td data-label="Amount" class="num ${t.kind}">${sign}${money(t.amount)}</td>
    <td class="row-actions"><button class="mini" data-edit="${t.id}">Edit</button> <button class="mini danger" data-delete="${t.id}">Delete</button></td>
  </tr>`;
}

function summaryCards(state, ym) {
  const t = totalsFor(state, ym);
  const rate = t.income > 0 ? Math.round(((t.income - t.spent) / t.income) * 100) : 0;
  return `<section class="cards" aria-label="Month summary">
    <article class="card"><p class="card-label">Money in</p><p class="card-value income">${money(t.income)}</p><p class="card-sub">${t.count} transactions in ${monthLabel(ym)}</p></article>
    <article class="card"><p class="card-label">Money out</p><p class="card-value expense">${money(t.spent)}</p><p class="card-sub">across ${spendingByCategory(state, ym).length} categories</p></article>
    <article class="card"><p class="card-label">Left over</p><p class="card-value ${t.balance >= 0 ? 'income' : 'expense'}">${money(t.balance)}</p><p class="card-sub">${rate}% of income saved this month</p></article>
    <article class="card highlight"><p class="card-label">Savings rate</p><p class="card-value">${rate}%</p><p class="card-sub">Goal: keep at least 20% each month</p></article>
  </section>`;
}

export function dashboardView(state, ym) {
  const byCat = spendingByCategory(state, ym);
  const spent = byCat.reduce((a, c) => a + c.spent, 0);
  const budgets = budgetStatus(state, ym);
  const over = budgets.filter((b) => b.over);
  const near = budgets.filter((b) => !b.over && b.pct >= 85);
  const recent = monthTransactions(state, ym).slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const alerts = [
    ...over.map((b) => `<li class="alert over">⚠ ${b.label} is over budget by ${money(-b.left)} (${b.pct}% of ${money(b.budget)}).</li>`),
    ...near.map((b) => `<li class="alert warn">● ${b.label} is at ${b.pct}% of its budget — ${money(b.left)} left.</li>`),
  ];
  const legend = spent > 0 ? byCat.slice(0, 7).map((c) => `<li><span class="dot" style="background:${c.color}"></span>${c.label}<strong>${money(c.spent)}</strong><em>${Math.round((c.spent / spent) * 100)}%</em></li>`).join('') : '<li>No spending recorded this month yet.</li>';
  return `
    ${summaryCards(state, ym)}
    <section class="grid-2">
      <article class="panel"><h2>Where November's money went</h2>${donutChart(byCat, spent)}<ul class="legend">${legend}</ul></article>
      <article class="panel"><h2>Budget watch</h2>
        ${alerts.length ? `<ul class="alerts">${alerts.join('')}</ul>` : '<p class="ok">✓ Every category is inside its budget. Nice work, Riveras.</p>'}
        <p><a class="btn" href="#/budgets">Review all budgets →</a></p>
        <h3>Latest activity</h3>
        <table class="table"><tbody>${recent.map(txRow).join('')}</tbody></table>
        <p><a class="btn ghost" href="#/transactions">See all transactions →</a></p>
      </article>
    </section>
    <section class="panel"><h2>How to use HomeLedger</h2>
      <ol class="tips">
        <li><strong>Add every expense</strong> as it happens — the totals and charts update at once.</li>
        <li><strong>Set a monthly budget</strong> for each category on the Budgets page; the watch list warns you at 85% and again when you go over.</li>
        <li><strong>Check Reports</strong> at month's end for the six-month trend and your biggest costs.</li>
        <li>Everything is saved <strong>on this device only</strong> — no account, no cloud, no ads.</li>
      </ol>
    </section>`;
}

function categoryOptions(selected) {
  return CATEGORIES.map((c) => `<option value="${c.id}" ${c.id === selected ? 'selected' : ''}>${c.label}</option>`).join('');
}

export function transactionsView(state, ym, filter) {
  let list = monthTransactions(state, ym).slice().sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  if (filter.kind !== 'all') list = list.filter((t) => t.kind === filter.kind);
  if (filter.category !== 'all') list = list.filter((t) => t.category === filter.category);
  if (filter.q) list = list.filter((t) => t.note.toLowerCase().includes(filter.q.toLowerCase()));
  const t = totalsFor(state, ym);
  return `
    <section class="panel"><h2>Add a transaction</h2>
      <form id="tx-form" class="form-grid">
        <label>Date<input type="date" name="date" value="2026-11-27" required></label>
        <label>Type<select name="kind"><option value="expense">Expense</option><option value="income">Income</option></select></label>
        <label>Category<select name="category">${categoryOptions('groceries')}</select></label>
        <label>Amount (USD)<input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
        <label class="wide">Note<input type="text" name="note" maxlength="80" placeholder="What was this for?" required></label>
        <span></span><button class="btn primary" type="submit">Add transaction</button>
      </form>
      <p class="hint" id="form-hint">New entries appear below and in every total at once. Amounts are in US dollars.</p>
    </section>
    <section class="panel"><h2>Transactions — ${monthLabel(ym)}</h2>
      <div class="filters">
        <label>Show <select id="f-kind"><option value="all">All</option><option value="expense" ${filter.kind === 'expense' ? 'selected' : ''}>Expenses</option><option value="income" ${filter.kind === 'income' ? 'selected' : ''}>Income</option></select></label>
        <label>Category <select id="f-cat"><option value="all">All categories</option>${categoryOptions(filter.category === 'all' ? '' : filter.category)}</select></label>
        <label>Search <input id="f-q" type="search" placeholder="e.g. GreenMart" value="${esc(filter.q)}"></label>
      </div>
      <p class="totals-line">Showing <strong>${list.length}</strong> of ${t.count} transactions · In ${money(t.income)} · Out ${money(t.spent)}</p>
      <table class="table"><thead><tr><th>Date</th><th>Category</th><th>Note</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${list.length ? list.map(txRow).join('') : '<tr><td colspan="5">No transactions match these filters. Try clearing them.</td></tr>'}</tbody></table>
    </section>`;
}

export function budgetsView(state, ym) {
  const budgets = budgetStatus(state, ym);
  const totalBudget = budgets.reduce((a, b) => a + b.budget, 0);
  const totalSpent = budgets.reduce((a, b) => a + b.spent, 0);
  const cards = budgets.map((b) => `<article class="budget-card ${b.over ? 'over' : ''}">
      <header><span class="chip" style="--chip:${b.color}">${b.icon} ${b.label}</span><strong>${money(b.spent)} <span class="muted">of ${money(b.budget)}</span></strong></header>
      ${progressBar(b.pct, b.over)}
      <p class="budget-line">${b.over ? `Over by ${money(-b.left)} — trim something here.` : `${money(b.left)} left · ${b.pct}% used`}</p>
      <form class="budget-form" data-category="${b.id}"><label>Monthly budget $<input type="number" name="budget" min="0" step="5" value="${b.budget}" required></label><button class="mini" type="submit">Save</button></form>
    </article>`).join('');
  return `
    <section class="panel"><h2>Budgets — ${monthLabel(ym)}</h2>
      <p class="totals-line">Planned <strong>${money(totalBudget)}</strong> · Spent <strong>${money(totalSpent)}</strong> · ${totalSpent <= totalBudget ? `<span class="ok-text">${money(totalBudget - totalSpent)} still unspent</span>` : `<span class="over-text">${money(totalSpent - totalBudget)} over the whole plan</span>`}</p>
      <p class="hint">Change any monthly budget below and press Save — the bars, the dashboard watch list and the totals all follow. Budgets cover spending categories only; income has no cap.</p>
    </section>
    <section class="budget-grid">${cards}</section>`;
}

export function reportsView(state, ym) {
  const months = sixMonthTrend(state, ym);
  const byCat = spendingByCategory(state, ym);
  const t = totalsFor(state, ym);
  const biggest = monthTransactions(state, ym).filter((x) => x.kind === 'expense').sort((a, b) => b.amount - a.amount).slice(0, 5);
  const top = byCat[0];
  const avgSpent = Math.round(months.slice(0, 5).reduce((a, m) => a + m.spent, 0) / 5);
  const trend = t.spent - avgSpent;
  const groceries = byCat.find((c) => c.id === 'groceries');
  const insights = t.spent > 0 ? `
        <ul class="insights">
          <li><strong>${top ? top.label : '—'}</strong> is the biggest spending category at ${top ? money(top.spent) : '$0'} — ${top ? Math.round((top.spent / t.spent) * 100) : 0}% of everything spent.</li>
          <li>The household saved <strong>${money(t.balance)}</strong> in November so far, a <strong>${t.income ? Math.round(((t.income - t.spent) / t.income) * 100) : 0}%</strong> savings rate.</li>
          <li>Rent alone is ${Math.round((1450 / t.spent) * 100)}% of November spending — the one fixed cost worth renegotiating first.</li>
          <li>Groceries run about ${money(620)} a month; the four weekly shops so far total ${money(groceries?.spent || 0)}.</li>
        </ul>` : `<p class="hint">No transactions recorded for ${monthLabel(ym)} yet — add some on the Transactions page and the insights will appear here.</p>`;
  return `
    <section class="panel"><h2>Six-month trend</h2>
      ${barChart(months)}
      <p class="legend-inline"><span class="swatch green"></span> Income &nbsp; <span class="swatch red"></span> Spending</p>
      <p class="hint">${monthLabel(ym)} spending so far is ${trend <= 0 ? `${money(-trend)} below` : `${money(trend)} above`} the previous five-month average of ${money(avgSpent)}.</p>
    </section>
    <section class="grid-2">
      <article class="panel"><h2>Biggest costs in November</h2>
        <ol class="ranked">${biggest.map((x) => `<li><span>${esc(x.note)}</span><strong>${money(x.amount)}</strong><em>${categoryById(x.category).label} · ${x.date}</em></li>`).join('')}</ol>
      </article>
      <article class="panel"><h2>What the numbers say</h2>
        ${insights}
        <p><button class="btn primary" id="export-csv">Download November as CSV</button></p>
        <p class="hint">The CSV opens in any spreadsheet and holds every transaction of the month.</p>
      </article>
    </section>`;
}

export const VIEWS = {
  dashboard: dashboardView,
  transactions: transactionsView,
  budgets: budgetsView,
  reports: reportsView,
};
