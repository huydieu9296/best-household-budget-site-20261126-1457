// HomeLedger main: routing, rendering and every control's behaviour.
// The site is one page with four hash routes: #/ dashboard, #/transactions,
// #/budgets and #/reports. Nothing leaves the browser.
import { HOUSEHOLD } from './data.js';
import { loadState, saveState, resetState, addTransaction, updateTransaction, deleteTransaction, setBudget, exportCsv, money, monthLabel } from './store.js';
import { VIEWS } from './views.js';

const state = loadState();
let ym = state.month;
const filter = { kind: 'all', category: 'all', q: '' };
let editingId = null;

const page = document.getElementById('page');
const monthPick = document.getElementById('month-pick');

function route() {
  const hash = location.hash.replace(/^#\/?/, '') || 'dashboard';
  const name = ['dashboard', 'transactions', 'budgets', 'reports'].includes(hash) ? hash : 'dashboard';
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === name);
    if (a.dataset.route === name) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  page.innerHTML = VIEWS[name](state, ym, filter);
  wireView(name);
  window.scrollTo(0, 0);
}

function fillForm(form, tx) {
  form.date.value = tx.date;
  form.kind.value = tx.kind;
  form.category.value = tx.category;
  form.amount.value = tx.amount;
  form.note.value = tx.note;
}

function wireView(name) {
  if (name === 'transactions') {
    const form = document.getElementById('tx-form');
    const hint = document.getElementById('form-hint');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const entry = {
        date: form.date.value,
        kind: form.kind.value,
        category: form.category.value,
        amount: parseFloat(form.amount.value),
        note: form.note.value.trim(),
      };
      if (!entry.note || !(entry.amount > 0)) {
        hint.textContent = 'Please fill in a note and an amount above zero.';
        return;
      }
      if (editingId) {
        updateTransaction(state, editingId, entry);
        hint.textContent = `Updated “${entry.note}” — ${money(entry.amount)}.`;
        editingId = null;
        form.querySelector('button[type=submit]').textContent = 'Add transaction';
      } else {
        addTransaction(state, entry);
        hint.textContent = `Added “${entry.note}” — ${money(entry.amount)}. It is in every total now.`;
      }
      form.reset();
      form.date.value = '2026-11-27';
      route();
    });
    document.getElementById('f-kind').addEventListener('change', (e) => { filter.kind = e.target.value; route(); });
    document.getElementById('f-cat').addEventListener('change', (e) => { filter.category = e.target.value; route(); });
    document.getElementById('f-q').addEventListener('input', (e) => { filter.q = e.target.value; route(); });
    page.querySelectorAll('[data-edit]').forEach((btn) => btn.addEventListener('click', () => {
      const tx = state.transactions.find((t) => t.id === btn.dataset.edit);
      if (!tx) return;
      editingId = tx.id;
      fillForm(form, tx);
      form.querySelector('button[type=submit]').textContent = 'Save changes';
      hint.textContent = `Editing “${tx.note}” — change what you need and press Save changes.`;
      form.scrollIntoView({ behavior: 'smooth' });
    }));
    page.querySelectorAll('[data-delete]').forEach((btn) => btn.addEventListener('click', () => {
      const tx = state.transactions.find((t) => t.id === btn.dataset.delete);
      if (!tx) return;
      if (confirm(`Delete “${tx.note}” (${money(tx.amount)})?`)) {
        deleteTransaction(state, tx.id);
        route();
      }
    }));
  }
  if (name === 'budgets') {
    page.querySelectorAll('.budget-form').forEach((f) => f.addEventListener('submit', (e) => {
      e.preventDefault();
      setBudget(state, f.dataset.category, parseFloat(f.budget.value));
      route();
    }));
  }
  if (name === 'reports') {
    document.getElementById('export-csv').addEventListener('click', () => {
      const blob = new Blob([exportCsv(state, ym)], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `homeledger-${ym}.csv`;
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }
}

function buildMonthOptions() {
  const months = ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'];
  monthPick.innerHTML = months.map((m) => `<option value="${m}" ${m === ym ? 'selected' : ''}>${monthLabel(m)}</option>`).join('');
}

monthPick.addEventListener('change', () => {
  ym = monthPick.value;
  state.month = ym;
  saveState(state);
  route();
});

document.getElementById('reset-data').addEventListener('click', () => {
  if (confirm('Reset HomeLedger to the sample Rivera family data? Your own entries will be replaced.')) {
    Object.assign(state, resetState());
    ym = state.month;
    buildMonthOptions();
    route();
  }
});

document.getElementById('household-name').textContent = HOUSEHOLD.name;
document.getElementById('household-members').textContent = HOUSEHOLD.members.join(' · ');
buildMonthOptions();
window.addEventListener('hashchange', route);
route();
