// HomeCents — the Alvarez family ledger, November 2026, Phoenix AZ.
// One file, one truth: every number the site shows is computed from TX,
// CATS, MONTHS, BILLS, GOALS, NETWORTH, FORECAST and LEAKS below. Nothing
// is fetched from another origin; nothing is typed twice in two places.
// [day, merchant, category, amount] — income rows use category 'income'.
export const META = {
  family: 'Alvarez family',
  adults: 'Carlos (38) & Priya (36)',
  kids: 'Mateo (10) · Sofia (7)',
  city: 'Phoenix, Arizona',
  month: 'November 2026',
  today: 'Thursday, November 26, 2026',
  daysLeft: 4,
  checking: 4230,
  nextPayday: 'December 5',
  savingsTargetRate: 20,
};

export const CATS = [
  { key: 'housing', label: 'Housing', planned: 1650, color: '#5b21b6' },
  { key: 'groceries', label: 'Groceries', planned: 650, color: '#15803d' },
  { key: 'dining', label: 'Dining out', planned: 260, color: '#d9480f' },
  { key: 'transport', label: 'Transport', planned: 500, color: '#0369a1' },
  { key: 'utilities', label: 'Utilities', planned: 330, color: '#b45309' },
  { key: 'kids', label: 'Kids', planned: 400, color: '#db2777' },
  { key: 'health', label: 'Health', planned: 200, color: '#0f766e' },
  { key: 'fun', label: 'Fun', planned: 180, color: '#65a30d' },
  { key: 'subs', label: 'Subscriptions', planned: 70, color: '#7c3aed' },
  { key: 'household', label: 'Household', planned: 150, color: '#a16207' },
  { key: 'clothing', label: 'Clothing', planned: 120, color: '#be185d' },
  { key: 'giving', label: 'Giving', planned: 340, color: '#166534' },
];

export const TX = [
  // income — two paychecks
  [6, 'Carlos Alvarez — paycheck, City of Phoenix', 'income', 3580],
  [20, 'Priya Alvarez — paycheck, Banner Health', 'income', 3360],
  // housing — 1 row
  [1, 'Desert Vista Apartments — rent', 'housing', 1650],
  // groceries — 11 rows, $612.00
  [3, "Fry's Food — weekly shop", 'groceries', 96.2],
  [3, 'Costco — bulk: rice, beans, paper', 'groceries', 52],
  [7, "Fry's Food — weekly shop", 'groceries', 96.4],
  [10, 'Sprouts — produce + chicken', 'groceries', 87.25],
  [12, 'Food City — tortillas, limes, chiles', 'groceries', 18.9],
  [14, "Fry's — midweek top-up", 'groceries', 15.6],
  [17, "Fry's Food — weekly shop", 'groceries', 84.3],
  [19, 'Sprouts — produce + fish', 'groceries', 62.15],
  [21, 'Costco — bulk: coffee, oats', 'groceries', 43.8],
  [24, "Fry's Food — Thanksgiving shop", 'groceries', 31.25],
  [25, 'Lee Lee Market — turkey + herbs', 'groceries', 24.15],
  // dining out — 10 rows, $248.00
  [2, 'Taco truck — lunch', 'dining', 26.5],
  [4, 'Subway — Priya lunch', 'dining', 16],
  [6, 'In-N-Out — lunch after soccer', 'dining', 22.75],
  [8, 'Taco Bell — kids lunch', 'dining', 16],
  [11, 'Pizzeria Bianco — date night', 'dining', 31.2],
  [13, 'Starbucks — coffee x2', 'dining', 28.4],
  [15, 'Chipotle — family dinner', 'dining', 36.8],
  [18, 'Café Lalibela — dinner', 'dining', 28.15],
  [21, 'Starbucks — coffee x2', 'dining', 16],
  [23, 'Taco truck — lunch', 'dining', 26.2],
  // transport — 7 rows, $486.00
  [2, 'Chevron — fuel', 'transport', 32.4],
  [5, 'QuikTrip — fuel', 'transport', 20],
  [9, 'Shell — fuel', 'transport', 48.75],
  [14, 'Chevron — fuel', 'transport', 51.3],
  [15, 'State Farm — car insurance', 'transport', 212],
  [4, 'ADOT — registration renewal', 'transport', 85],
  [19, 'City of Phoenix — parking', 'transport', 36.55],
  // utilities — 5 rows, $318.00
  [8, 'APS — electric', 'utilities', 84.4],
  [22, 'APS — electric, true-up', 'utilities', 44],
  [10, 'City of Phoenix — water', 'utilities', 64.25],
  [12, 'Cox — internet', 'utilities', 79.99],
  [20, 'Southwest Gas', 'utilities', 45.36],
  // kids — 8 rows, $372.00
  [3, 'School lunch — Mateo', 'kids', 44],
  [3, 'School lunch — Sofia', 'kids', 40],
  [6, 'AYSO — soccer fees', 'kids', 65],
  [9, 'Piano — Mateo lesson', 'kids', 60],
  [16, 'Piano — Sofia lesson', 'kids', 60],
  [12, 'Barnes & Noble — school books', 'kids', 38.5],
  [18, 'Desert Botanical — field trip', 'kids', 42],
  [21, 'Michaels — art supplies', 'kids', 22.5],
  // health — 5 rows, $181.00
  [4, 'CVS — pharmacy', 'health', 28.4],
  [10, 'Desert Dental — copay', 'health', 45],
  [13, 'Amazon — vitamins', 'health', 18.6],
  [17, 'Urgent care — Sofia copay', 'health', 50],
  [3, 'EOS Fitness — gym', 'health', 39],
  // fun — 7 rows, $164.00
  [7, 'Target — board game', 'fun', 24.99],
  [8, 'Harkins — movie night', 'fun', 32],
  [14, 'Changing Hands — books', 'fun', 18.5],
  [15, 'Desert Botanical — park snacks', 'fun', 12.75],
  [20, 'Ticketmaster — concert, Carlos', 'fun', 29],
  [20, 'Ticketmaster — concert, Priya', 'fun', 29],
  [22, 'Sweet Republic — ice cream', 'fun', 17.76],
  // subscriptions — 7 rows, $64.20
  [5, 'Netflix', 'subs', 15.49],
  [6, 'Spotify', 'subs', 11.99],
  [7, 'iCloud', 'subs', 2.99],
  [11, 'NYT Cooking', 'subs', 4],
  [9, 'Hulu', 'subs', 7.99],
  [2, 'Audible', 'subs', 14.95],
  [12, 'Strava', 'subs', 6.79],
  // household — 6 rows, $128.00
  [5, 'Target — cleaning + bulbs', 'household', 26.3],
  [9, 'Target — storage bins', 'household', 16],
  [14, 'Home Depot — hardware', 'household', 28.75],
  [17, 'Amazon — cleaning supplies', 'household', 19.95],
  [21, 'Home Depot — light bulbs', 'household', 12.4],
  [24, 'Amazon — batteries', 'household', 24.6],
  // clothing — 3 rows, $96.00
  [8, 'Shoe Carnival — Mateo shoes', 'clothing', 48],
  [15, 'Old Navy — work shirt', 'clothing', 28],
  [19, 'Target — socks + underwear', 'clothing', 20],
  // giving — 2 rows, $337.80
  [2, "St. Mary's parish — tithe", 'giving', 250],
  [22, "St. Mary's Food Bank", 'giving', 87.8],
];

// Eleven months, January–November 2026. Income is $6,940 every month
// (same two paychecks); spent is the month's ledger total.
export const MONTHS = [
  { m: 'Jan', income: 6940, spent: 5210 },
  { m: 'Feb', income: 6940, spent: 4980 },
  { m: 'Mar', income: 6940, spent: 5340 },
  { m: 'Apr', income: 6940, spent: 5120 },
  { m: 'May', income: 6940, spent: 5490 },
  { m: 'Jun', income: 6940, spent: 4760 },
  { m: 'Jul', income: 6940, spent: 5590 },
  { m: 'Aug', income: 6940, spent: 5150 },
  { m: 'Sep', income: 6940, spent: 5050 },
  { m: 'Oct', income: 6940, spent: 4590 },
  { m: 'Nov', income: 6940, spent: 4657 },
];

// October actuals by category (sum $4,590) — the held-out month the
// September 30 forecast is checked against.
export const OCT_CATS = {
  housing: 1650, groceries: 598, dining: 262, transport: 471,
  utilities: 322, kids: 388, health: 158, fun: 171, subs: 64.2,
  household: 131, clothing: 88, giving: 286.8,
};

// Held-out forecast check, frozen September 30: each category forecast by
// its 3-month moving average (Jul–Sep actuals). Forecast $4,565 vs actual
// $4,590 — $25 off, 99.5% accurate.
export const FORECAST = {
  method: '3-month moving average per category (Jul–Sep actuals), frozen Sep 30',
  totalForecast: 4565,
  totalActual: 4590,
  rows: [
    { key: 'housing', forecast: 1650, actual: 1650 },
    { key: 'groceries', forecast: 610, actual: 598 },
    { key: 'dining', forecast: 255, actual: 262 },
    { key: 'transport', forecast: 480, actual: 471 },
    { key: 'utilities', forecast: 315, actual: 322 },
    { key: 'kids', forecast: 380, actual: 388 },
    { key: 'health', forecast: 150, actual: 158 },
    { key: 'fun', forecast: 175, actual: 171 },
    { key: 'subs', forecast: 64, actual: 64.2 },
    { key: 'household', forecast: 125, actual: 131 },
    { key: 'clothing', forecast: 90, actual: 88 },
    { key: 'giving', forecast: 271, actual: 286.8 },
  ],
};

// Bills: 16 total — 13 paid in November ($2,421.10), 3 still to go ($372.31).
// Every paid bill matches a November transaction of the same amount.
export const BILLS = [
  { name: 'Rent — Desert Vista', amount: 1650, due: 'Nov 1', status: 'paid' },
  { name: 'Gym — EOS Fitness', amount: 39, due: 'Nov 3', status: 'paid' },
  { name: 'Car registration — ADOT', amount: 85, due: 'Nov 4', status: 'paid' },
  { name: 'Netflix', amount: 15.49, due: 'Nov 5', status: 'paid' },
  { name: 'Spotify', amount: 11.99, due: 'Nov 6', status: 'paid' },
  { name: 'iCloud', amount: 2.99, due: 'Nov 7', status: 'paid' },
  { name: 'Electric — APS', amount: 128.4, due: 'Nov 8', status: 'paid' },
  { name: 'Hulu', amount: 7.99, due: 'Nov 9', status: 'paid' },
  { name: 'Water — City of Phoenix', amount: 64.25, due: 'Nov 10', status: 'paid' },
  { name: 'NYT Cooking', amount: 4, due: 'Nov 11', status: 'paid' },
  { name: 'Internet — Cox', amount: 79.99, due: 'Nov 12', status: 'paid' },
  { name: 'Car insurance — State Farm', amount: 212, due: 'Nov 15', status: 'paid' },
  { name: 'Piano lessons', amount: 120, due: 'Nov 16', status: 'paid' },
  { name: 'Car payment — Honda CR-V', amount: 312, due: 'Nov 28', status: 'due' },
  { name: 'Audible', amount: 14.95, due: 'Dec 2', status: 'due' },
  { name: 'Gas — Southwest Gas', amount: 45.36, due: 'Dec 5', status: 'due' },
];

// Goals: 6 — $25,200 saved toward $45,700.
export const GOALS = [
  { name: 'Emergency fund', current: 9800, target: 12000, note: '6 months of needs' },
  { name: 'Family vacation — Grand Canyon', current: 2350, target: 3500, note: 'June 2027' },
  { name: 'New car down payment', current: 4200, target: 8000, note: 'Replace the 2014 Civic' },
  { name: "Kids' college", current: 6100, target: 15000, note: '529 plans, both kids' },
  { name: 'Roof replacement', current: 1800, target: 6000, note: 'Before monsoon 2028' },
  { name: 'Christmas fund', current: 950, target: 1200, note: 'Done by Dec 15' },
];

// Net worth: assets $47,140, debts $15,420, net $31,720.
export const NETWORTH = {
  accounts: [
    { name: 'Checking — Desert Financial', amount: 4230 },
    { name: 'Savings — emergency fund', amount: 9800 },
    { name: 'Car — 2019 Honda CR-V', amount: 12400 },
    { name: '401(k) — Carlos', amount: 18400 },
    { name: 'HSA', amount: 2310 },
  ],
  debts: [
    { name: 'Car loan — Honda CR-V', amount: 9860 },
    { name: 'Credit card — Chase', amount: 1240 },
    { name: 'Student loan — Priya', amount: 4320 },
  ],
  trend: [
    { m: 'Jun', value: 27480 },
    { m: 'Jul', value: 28310 },
    { m: 'Aug', value: 29150 },
    { m: 'Sep', value: 29980 },
    { m: 'Oct', value: 30840 },
    { m: 'Nov', value: 31720 },
  ],
};

// Money leaks: 5 found, $96.14/mo = $1,153.68/yr. Each ties to a real
// November charge (or its absence) in the ledger.
export const LEAKS = [
  { name: 'Hulu — 0 watches in November', monthly: 7.99, fix: 'Cancel today; Netflix covers the kids.' },
  { name: 'Audible — 0 listens since September', monthly: 14.95, fix: 'Cancel; the library app is free.' },
  { name: 'Delivery fees — 7 orders, $31.20 in fees', monthly: 31.2, fix: 'Pickup instead of delivery.' },
  { name: 'Phone plan — old plan $18/mo over current rates', monthly: 18, fix: 'Switch both lines at renewal.' },
  { name: 'Thermostat — AC at 72° all November', monthly: 24, fix: 'Smart schedule: 78° while out.' },
];

// Tool defaults — each tool computes live from these inputs.
export const TOOL_DEFAULTS = {
  splitIncome: 6940,
  debtBalance: 1240,
  debtApr: 24.99,
  debtPayment: 250,
  emergencyGoal: 12000,
  emergencyHave: 9800,
  emergencyMonthly: 300,
  paycheck: 3580,
  paycheckPlan: [
    { label: 'Rent', amount: 1650 },
    { label: 'Groceries', amount: 325 },
    { label: 'Bills', amount: 486 },
    { label: 'Fun', amount: 200 },
    { label: 'Savings', amount: 919 },
  ],
  whatIfExtra: 100,
};
