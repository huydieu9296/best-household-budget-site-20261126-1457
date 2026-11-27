// HomeLedger seed data: the sample household is the Rivera family of four.
// Every figure below is invented sample data so the site opens full of life;
// a real household replaces it by adding its own transactions.
export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#2f6f5e', icon: '⌂' },
  { id: 'groceries', label: 'Groceries', color: '#4c9a52', icon: '◍' },
  { id: 'utilities', label: 'Utilities', color: '#c98a2b', icon: '⚡' },
  { id: 'transport', label: 'Transport', color: '#3d7ea6', icon: '➤' },
  { id: 'dining', label: 'Dining out', color: '#c65b4e', icon: '✦' },
  { id: 'kids', label: 'Kids & school', color: '#7a5fb0', icon: '✎' },
  { id: 'health', label: 'Health', color: '#3f9d8f', icon: '+' },
  { id: 'fun', label: 'Fun & streaming', color: '#b0709e', icon: '♪' },
  { id: 'shopping', label: 'Shopping', color: '#8a6d4b', icon: '▣' },
  { id: 'savings', label: 'Savings', color: '#2f6f5e', icon: '⬢' },
  { id: 'income', label: 'Income', color: '#2f6f5e', icon: '$' },
  { id: 'other', label: 'Other', color: '#8b8f98', icon: '•' },
];

export const MONTHLY_BUDGETS = {
  housing: 1450,
  groceries: 620,
  utilities: 240,
  transport: 310,
  dining: 220,
  kids: 280,
  health: 150,
  fun: 90,
  shopping: 200,
  savings: 500,
};

// November 2026, the month the site opens on. Amounts are US dollars.
export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', kind: 'income', category: 'income', note: 'Mara — salary, Northwind Studio', amount: 2850 },
  { id: 't02', date: '2026-11-01', kind: 'income', category: 'income', note: 'Luis — salary, City Library', amount: 2320 },
  { id: 't03', date: '2026-11-02', kind: 'expense', category: 'housing', note: 'November rent', amount: 1450 },
  { id: 't04', date: '2026-11-02', kind: 'expense', category: 'utilities', note: 'Electric bill — October', amount: 96.4 },
  { id: 't05', date: '2026-11-03', kind: 'expense', category: 'groceries', note: 'Weekly shop — GreenMart', amount: 148.2 },
  { id: 't06', date: '2026-11-04', kind: 'expense', category: 'transport', note: 'Bus passes for Mara and Luis', amount: 84 },
  { id: 't07', date: '2026-11-05', kind: 'expense', category: 'kids', note: 'School lunch money — Sofia', amount: 45 },
  { id: 't08', date: '2026-11-06', kind: 'expense', category: 'dining', note: 'Pizza night with the kids', amount: 38.5 },
  { id: 't09', date: '2026-11-07', kind: 'expense', category: 'groceries', note: 'Farmers market', amount: 52.75 },
  { id: 't10', date: '2026-11-08', kind: 'expense', category: 'fun', note: 'Family movie streaming + rental', amount: 24.99 },
  { id: 't11', date: '2026-11-09', kind: 'expense', category: 'health', note: 'Pharmacy — vitamins and cold medicine', amount: 31.2 },
  { id: 't12', date: '2026-11-10', kind: 'expense', category: 'groceries', note: 'Weekly shop — GreenMart', amount: 162.4 },
  { id: 't13', date: '2026-11-11', kind: 'expense', category: 'transport', note: 'Fuel — family car', amount: 46.8 },
  { id: 't14', date: '2026-11-12', kind: 'expense', category: 'shopping', note: 'Winter jackets for the kids', amount: 118.9 },
  { id: 't15', date: '2026-11-13', kind: 'expense', category: 'dining', note: 'Lunch out — Luis and Mara', amount: 27.6 },
  { id: 't16', date: '2026-11-14', kind: 'expense', category: 'utilities', note: 'Internet + phone', amount: 89 },
  { id: 't17', date: '2026-11-15', kind: 'income', category: 'income', note: 'Mara — freelance illustration', amount: 340 },
  { id: 't18', date: '2026-11-15', kind: 'expense', category: 'kids', note: 'Sofia — art class fee', amount: 60 },
  { id: 't19', date: '2026-11-16', kind: 'expense', category: 'groceries', note: 'Weekly shop — GreenMart', amount: 139.85 },
  { id: 't20', date: '2026-11-17', kind: 'expense', category: 'health', note: 'Dentist check-up — Leo', amount: 75 },
  { id: 't21', date: '2026-11-18', kind: 'expense', category: 'transport', note: 'Fuel — family car', amount: 42.3 },
  { id: 't22', date: '2026-11-19', kind: 'expense', category: 'dining', note: 'Takeaway — busy Thursday', amount: 33.4 },
  { id: 't23', date: '2026-11-20', kind: 'expense', category: 'fun', note: 'Board game for family night', amount: 29.95 },
  { id: 't24', date: '2026-11-21', kind: 'expense', category: 'shopping', note: 'Shoes — Luis', amount: 64.5 },
  { id: 't25', date: '2026-11-22', kind: 'expense', category: 'groceries', note: 'Weekly shop — GreenMart', amount: 128.6 },
  { id: 't26', date: '2026-11-23', kind: 'expense', category: 'kids', note: 'Leo — football boots', amount: 52 },
  { id: 't27', date: '2026-11-24', kind: 'expense', category: 'utilities', note: 'Water bill', amount: 41.75 },
  { id: 't28', date: '2026-11-25', kind: 'expense', category: 'savings', note: 'Transfer to holiday fund', amount: 250 },
  { id: 't29', date: '2026-11-26', kind: 'expense', category: 'dining', note: 'Thanksgiving groceries top-up', amount: 46.2 },
  { id: 't30', date: '2026-11-26', kind: 'expense', category: 'groceries', note: 'Thanksgiving dinner shop', amount: 96.3 },
];

// Past months, used only for the six-month trend chart on the Reports page.
export const MONTHLY_HISTORY = [
  { month: '2026-06', income: 5120, spent: 4180 },
  { month: '2026-07', income: 5170, spent: 4025 },
  { month: '2026-08', income: 5090, spent: 4310 },
  { month: '2026-09', income: 5240, spent: 3965 },
  { month: '2026-10', income: 5180, spent: 4090 },
  { month: '2026-11', income: 5510, spent: 0 },
];

export const HOUSEHOLD = {
  name: 'The Rivera Family',
  members: ['Mara', 'Luis', 'Sofia (10)', 'Leo (7)'],
  month: '2026-11',
  currency: 'USD',
};
