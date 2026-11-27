// HomeLedger store: the household's money, kept in localStorage.
// Everything the views show comes from here, so every control on the site
// reads and writes through these few functions.
import { CATEGORIES, MONTHLY_BUDGETS, SEED_TRANSACTIONS, MONTHLY_HISTORY, HOUSEHOLD } from './data.js';

const STORAGE_KEY = 'homeledger-v1';

function freshState() {
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    budgets: { ...MONTHLY_BUDGETS },
    month: HOUSEHOLD.month,
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || typeof parsed.budgets !== 'object') return freshState();
    return parsed;
  } catch {
    return freshState();
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetState() {
  const state = freshState();
  saveState(state);
  return state;
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
}

export function money(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

export function monthLabel(ym) {
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

export function monthTransactions(state, ym) {
  return state.transactions.filter((t) => t.date.startsWith(ym));
}

export function totalsFor(state, ym) {
  const list = monthTransactions(state, ym);
  let income = 0;
  let spent = 0;
  for (const t of list) {
    if (t.kind === 'income') income += t.amount;
    else spent += t.amount;
  }
  return { income, spent, balance: income - spent, count: list.length };
}

export function spendingByCategory(state, ym) {
  const sums = {};
  for (const t of monthTransactions(state, ym)) {
    if (t.kind !== 'expense') continue;
    sums[t.category] = (sums[t.category] || 0) + t.amount;
  }
  return CATEGORIES.filter((c) => c.id !== 'income')
    .map((c) => ({ ...c, spent: sums[c.id] || 0, budget: state.budgets[c.id] || 0 }))
    .filter((c) => c.spent > 0 || c.budget > 0)
    .sort((a, b) => b.spent - a.spent);
}

export function budgetStatus(state, ym) {
  return spendingByCategory(state, ym)
    .filter((c) => c.budget > 0)
    .map((c) => ({
      ...c,
      left: c.budget - c.spent,
      pct: Math.round((c.spent / c.budget) * 100),
      over: c.spent > c.budget,
    }));
}

export function addTransaction(state, entry) {
  const id = 't' + Date.now().toString(36) + Math.floor(Math.random() * 1000);
  const tx = { id, ...entry, amount: Math.round(entry.amount * 100) / 100 };
  state.transactions.push(tx);
  saveState(state);
  return tx;
}

export function updateTransaction(state, id, entry) {
  const tx = state.transactions.find((t) => t.id === id);
  if (!tx) return null;
  Object.assign(tx, entry, { amount: Math.round(entry.amount * 100) / 100 });
  saveState(state);
  return tx;
}

export function deleteTransaction(state, id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState(state);
}

export function setBudget(state, categoryId, amount) {
  state.budgets[categoryId] = Math.max(0, Math.round(amount * 100) / 100);
  saveState(state);
}

export function sixMonthTrend(state, ym) {
  const current = totalsFor(state, ym);
  const history = MONTHLY_HISTORY.map((h) => ({ ...h }));
  const last = history[history.length - 1];
  if (last.month === ym) last.spent = current.spent;
  return history;
}

export function exportCsv(state, ym) {
  const rows = [['Date', 'Type', 'Category', 'Note', 'Amount (USD)']];
  const list = monthTransactions(state, ym).slice().sort((a, b) => a.date.localeCompare(b.date));
  for (const t of list) {
    const note = '"' + String(t.note).replaceAll('"', '""') + '"';
    rows.push([t.date, t.kind, categoryById(t.category).label, note, t.amount.toFixed(2)]);
  }
  return rows.map((r) => r.join(',')).join('\n');
}
