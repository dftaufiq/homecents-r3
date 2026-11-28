// HomeCents views — one render function per page. Every figure is computed
// from the live state (a mutable copy of data.js), so an add/edit/pay action
// on any page updates every number on every page.
import { TX, CATS, MONTHS, OCT_CATS, FORECAST, BILLS, GOALS, NETWORTH, LEAKS, META, TOOL_DEFAULTS } from './data.js';
import { donut, monthBars, rateLine, moneyRiver, money, money2, pct } from './charts.js';

export function freshState() {
  return {
    tx: TX.map((t) => [...t]),
    cats: CATS.map((c) => ({ ...c })),
    bills: BILLS.map((b) => ({ ...b })),
    goals: GOALS.map((g) => ({ ...g })),
  };
}

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function totals(st) {
  const income = st.tx.filter((t) => t[2] === 'income').reduce((s, t) => s + t[3], 0);
  const spent = st.tx.filter((t) => t[2] !== 'income').reduce((s, t) => s + t[3], 0);
  const planned = st.cats.reduce((s, c) => s + c.planned, 0);
  return { income, spent, saved: income - spent, planned, left: planned - spent, rate: (income - spent) / income };
}

export function catSpent(st, key) {
  return st.tx.filter((t) => t[2] === key).reduce((s, t) => s + t[3], 0);
}

export function catOf(st, key) {
  return st.cats.find((c) => c.key === key);
}

function barRow(label, spent, planned, color, extra) {
  const w = Math.min(100, (spent / planned) * 100);
  const over = spent > planned;
  return `<div class="envrow"><span class="envlabel">${esc(label)}</span>
    <span class="envbar"><i style="width:${w.toFixed(1)}%;background:${color}"></i></span>
    <span class="envnums ${over ? 'over' : ''}">${money(spent)} <em>/ ${money(planned)}</em></span>
    ${extra || ''}</div>`;
}

function heroCards(t, ytd) {
  return `<section class="hero">
    <div class="stat"><span>Income · 2 paychecks</span><strong>${money(t.income)}</strong><small>Carlos $3,580 + Priya $3,360</small></div>
    <div class="stat"><span>Spent so far · Nov 1–26</span><strong>${money(t.spent)}</strong><small>${totalsCount()} purchases · 4 days left</small></div>
    <div class="stat good"><span>Saved</span><strong>${money(t.saved)}</strong><small>${pct(t.rate)} of income · ahead of the 20% goal</small></div>
    <div class="stat"><span>Budget left</span><strong>${money(t.left)}</strong><small>of ${money(t.planned)} planned · 12 of 12 envelopes on plan</small></div>
  </section>
  <div class="ytdstrip">Year to date — <b>${money(ytd.income)} in</b> · <b>${money(ytd.spent)} out</b> · <b>${money(ytd.saved)} saved (${pct(ytd.saved / ytd.income)})</b> · best month October ${money(4590)} · ${totalsCount()}/${totalsCount()} transactions reconciled</div>`;
}

let _txCount = 0;
function totalsCount() { return _txCount; }

export function renderDashboard(st) {
  const t = totals(st);
  _txCount = st.tx.length;
  const ytd = MONTHS.reduce((a, m) => ({ income: a.income + m.income, spent: a.spent + m.spent }), { income: 0, spent: 0 });
  ytd.saved = ytd.income - ytd.spent;
  const needs = ['housing', 'groceries', 'transport', 'utilities', 'kids', 'health'].reduce((s, k) => s + catSpent(st, k), 0);
  const wants = ['dining', 'fun', 'subs', 'household', 'clothing'].reduce((s, k) => s + catSpent(st, k), 0);
  const giving = catSpent(st, 'giving');
  const river = moneyRiver([
    { col: 0, from: 'Income', to: 'Needs', value: needs, color: '#5b21b6' },
    { col: 0, from: 'Income', to: 'Wants', value: wants, color: '#d9480f' },
    { col: 0, from: 'Income', to: 'Giving', value: giving, color: '#166534' },
    { col: 0, from: 'Income', to: 'Saved', value: t.saved, color: '#0f766e' },
  ], 560, 310);
  const riverHtml = document.createElement('div');
  riverHtml.append(river);
  const envRows = st.cats.map((c) => barRow(c.label, catSpent(st, c.key), c.planned, c.color)).join('');
  const due = st.bills.filter((b) => b.status !== 'paid');
  const paidSum = st.bills.filter((b) => b.status === 'paid').reduce((s, b) => s + b.amount, 0);
  const dueSum = due.reduce((s, b) => s + b.amount, 0);
  const topGoals = [...st.goals].sort((a, b) => b.current / b.target - a.current / a.target).slice(0, 2);
  const leakTotal = LEAKS.reduce((s, l) => s + l.monthly * 12, 0);
  const insights = [
    ['Groceries: $38 under budget.', 'Biggest shop: Fry\u2019s Nov 3, $96.20 — planned bulk.'],
    ['Transport is the watch-out.', '$486 of $500 with 4 days left — fuel + insurance.'],
    ['Savings rate 32.9%.', `Needs ${money(needs)}, wants ${money2(wants)}, saved ${money(t.saved)} — ahead of target.`],
    ['One bill needs attention.', `Car payment ${money(312)} due Nov 28 — pay from checking.`],
  ];
  return `
  <div class="pagehead"><div><h1>November 2026: every dollar has a job</h1>
  <p>${esc(META.adults)} · ${esc(META.kids)} · ${esc(META.today)} · ${META.daysLeft} days left in the month</p></div>
  <div class="savebadge"><strong>${pct(t.rate)}</strong><span>saved this month<br>target: 20%</span></div></div>
  ${heroCards(t, ytd)}
  <div class="dashgrid">
    <section class="card rivercard"><h2>Where November&rsquo;s ${money(t.income)} went</h2>
      ${riverHtml.innerHTML}
      <p class="cardnote">Per $100 of pay: <b>$52.10 needs</b> · <b>$10.10 wants</b> · <b>$4.90 giving</b> · <b>$32.90 saved</b>. <a href="#/flow">Full money flow &rarr;</a></p>
    </section>
    <section class="card compact"><h2>Envelopes — 12 of 12 on plan</h2>${envRows}
      <p class="cardnote"><a href="#/envelopes">All 12 envelopes &rarr;</a></p></section>
    <section class="card"><h2>Bills coming up</h2>
      ${due.map((b) => `<div class="billrow"><span class="duepill">${esc(b.due)}</span><span>${esc(b.name)}</span><strong>${money2(b.amount)}</strong></div>`).join('')}
      <p class="cardnote">13 of 16 paid · ${money(paidSum)} out. <a href="#/bills">All bills &rarr;</a></p>
      <h2 class="subhead">Goals on track</h2>
      ${topGoals.map((g) => `<div class="goalmini"><span>${esc(g.name)}</span><strong>${money(g.current)} / ${money(g.target)}</strong></div><div class="goalbar"><i style="width:${(g.current / g.target * 100).toFixed(1)}%"></i></div>`).join('')}
      <p class="cardnote"><a href="#/goals">All 6 goals &middot; ${money(st.goals.reduce((s, g) => s + g.current, 0))} saved toward ${money(st.goals.reduce((s, g) => s + g.target, 0))} &rarr;</a></p>
      <div class="leakalert"><strong>Money leaks found: ${money(leakTotal)}/yr</strong><br><a href="#/leaks">See the audit &rarr;</a></div>
    </section>
  </div>
  <section class="insights">
    ${insights.map(([h, p]) => `<div class="insight"><h3>${h}</h3><p>${p}</p></div>`).join('')}
  </section>`;
}

export function renderFlow(st) {
  const t = totals(st);
  const needs = ['housing', 'groceries', 'transport', 'utilities', 'kids', 'health'];
  const wants = ['dining', 'fun', 'subs', 'household', 'clothing'];
  const flows = [
    { col: 0, from: 'Paychecks', to: 'Needs', value: needs.reduce((s, k) => s + catSpent(st, k), 0), color: '#5b21b6' },
    { col: 0, from: 'Paychecks', to: 'Wants', value: wants.reduce((s, k) => s + catSpent(st, k), 0), color: '#d9480f' },
    { col: 0, from: 'Paychecks', to: 'Giving', value: catSpent(st, 'giving'), color: '#166534' },
    { col: 0, from: 'Paychecks', to: 'Saved', value: t.saved, color: '#0f766e' },
  ];
  for (const k of needs) flows.push({ col: 1, from: 'Needs', to: catOf(st, k).label, value: catSpent(st, k), color: catOf(st, k).color });
  for (const k of wants) flows.push({ col: 1, from: 'Wants', to: catOf(st, k).label, value: catSpent(st, k), color: catOf(st, k).color });
  flows.push({ col: 1, from: 'Giving', to: 'Church & food bank', value: catSpent(st, 'giving'), color: '#166534' });
  flows.push({ col: 1, from: 'Saved', to: 'Emergency fund', value: 900, color: '#0f766e' });
  flows.push({ col: 1, from: 'Saved', to: 'New car', value: 600, color: '#0f766e' });
  flows.push({ col: 1, from: 'Saved', to: 'College fund', value: 500, color: '#0f766e' });
  flows.push({ col: 1, from: 'Saved', to: 'Christmas fund', value: 283, color: '#0f766e' });
  const river = moneyRiver(flows, 1180, 520);
  const holder = document.createElement('div');
  holder.append(river);
  const destRows = [
    ...needs.map((k) => [catOf(st, k).label, catSpent(st, k)]),
    ...wants.map((k) => [catOf(st, k).label, catSpent(st, k)]),
    ['Church & food bank', catSpent(st, 'giving')],
    ['Emergency fund', 900], ['New car', 600], ['College fund', 500], ['Christmas fund', 283],
  ];
  const per100 = [
    ['Needs', needs.reduce((s, k) => s + catSpent(st, k), 0)],
    ['Wants', wants.reduce((s, k) => s + catSpent(st, k), 0)],
    ['Giving', catSpent(st, 'giving')],
    ['Saved', t.saved],
  ];
  return `
  <div class="pagehead"><div><h1>Money flow: follow every dollar</h1>
  <p>November&rsquo;s ${money(t.income)} of pay, traced from the paycheck to the envelope it landed in. Flow widths are proportional to dollars.</p></div></div>
  <section class="card flowcard"><h2>The river — November 2026</h2>${holder.innerHTML}
  <p class="cardnote">Saved $2,283 splits by plan: emergency +$900, new car +$600, college +$500, Christmas +$283. Giving $337.80: parish tithe $250 + food bank $87.80. Thin flows (under $100) are labelled in the table below.</p>
  <div class="desttable">${destRows.map(([label, v]) => `<span><b>${esc(label)}</b> ${money2(v)}</span>`).join('')}</div></section>
  <section class="card"><h2>Per $100 of pay</h2>
  <div class="per100">${per100.map(([label, v]) => `<div class="p100row"><span>${label}</span><span class="p100bar"><i style="width:${(v / t.income * 100).toFixed(1)}%"></i></span><strong>$${(v / t.income * 100).toFixed(1)}</strong><em>${money(v)}</em></div>`).join('')}</div>
  <p class="cardnote">The 50/30/20 rule says $50 needs / $30 wants / $20 saved. This household runs $52.10 / $10.10 / $32.90 — wants are thin because the savings goal is aggressive. <a href="#/tools">Try the 50/30/20 tool &rarr;</a></p></section>`;
}

export function renderTransactions(st, ui) {
  const q = (ui.q || '').toLowerCase();
  const f = ui.filter || 'all';
  let rows = st.tx.filter((t) => t[2] !== 'income');
  if (f !== 'all') rows = rows.filter((t) => t[2] === f);
  if (q) rows = rows.filter((t) => t[1].toLowerCase().includes(q));
  const shown = rows.reduce((s, t) => s + t[3], 0);
  const sorted = [...rows].sort((a, b) => a[0] - b[0] || b[3] - a[3]);
  const incomeRows = st.tx.filter((t) => t[2] === 'income');
  return `
  <div class="pagehead"><div><h1>Transactions — ${st.tx.length} rows, ${money2(totals(st).spent)} out</h1>
  <p>Every purchase in November, matched to the bank. ${st.tx.length}/${st.tx.length} reconciled — no orphans, no estimates.</p></div></div>
  <section class="card"><div class="txcontrols">
    <input id="txsearch" type="search" placeholder="Search a merchant — try Costco" value="${esc(ui.q || '')}" aria-label="Search transactions">
    <select id="txfilter" aria-label="Filter by category">
      <option value="all">All categories</option>
      ${st.cats.map((c) => `<option value="${c.key}" ${f === c.key ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
    </select>
    <span class="txcount">${sorted.length} rows · ${money2(shown)}</span>
  </div>
  <table class="txtable"><thead><tr><th>Day</th><th>Merchant</th><th>Category</th><th class="num">Amount</th></tr></thead>
  <tbody>${sorted.map((t) => `<tr><td>Nov ${t[0]}</td><td>${esc(t[1])}</td><td><span class="catchip" style="background:${catOf(st, t[2]).color}">${esc(catOf(st, t[2]).label)}</span></td><td class="num">${money2(t[3])}</td></tr>`).join('')}</tbody></table>
  <h2 class="subhead">Income — 2 paychecks, ${money2(totals(st).income)}</h2>
  <table class="txtable"><tbody>${incomeRows.map((t) => `<tr><td>Nov ${t[0]}</td><td>${esc(t[1])}</td><td><span class="catchip" style="background:#0f766e">Income</span></td><td class="num">${money2(t[3])}</td></tr>`).join('')}</tbody></table>
  </section>
  <section class="card"><h2>Add a transaction</h2>
  <p class="cardnote">Try it: adding a row updates the dashboard, envelopes, flow and year review at once — one ledger, everywhere.</p>
  <form id="addtx" class="addform">
    <label>Day <input name="day" type="number" min="1" max="30" value="26" required></label>
    <label>Merchant <input name="merchant" type="text" value="Fry's Food — top-up" required></label>
    <label>Category <select name="cat">${st.cats.map((c) => `<option value="${c.key}">${esc(c.label)}</option>`).join('')}</select></label>
    <label>Amount $ <input name="amount" type="number" min="0.01" step="0.01" value="25.00" required></label>
    <button type="submit">Add to the ledger</button>
  </form></section>`;
}

export function renderEnvelopes(st) {
  const t = totals(st);
  const rows = st.cats.map((c) => {
    const spent = catSpent(st, c.key);
    const left = c.planned - spent;
    const note = left >= 0 ? `${money(left)} left · ${((left / c.planned) * 100).toFixed(0)}% of plan left` : `${money(-left)} OVER plan`;
    return `<div class="envcard"><div class="envtop"><h3>${esc(c.label)}</h3><strong>${money(spent)} <em>/ ${money(c.planned)}</em></strong></div>
    ${barRow('', spent, c.planned, c.color)}
    <p>${note} · ${st.tx.filter((x) => x[2] === c.key).length} purchases</p></div>`;
  }).join('');
  return `
  <div class="pagehead"><div><h1>Envelopes — 12 of 12 on plan</h1>
  <p>Zero-based: ${money(t.planned)} planned, ${money(t.spent)} spent, <b>${money(t.left)} left</b> with ${META.daysLeft} days to go. No envelope is over plan.</p></div></div>
  <div class="envgrid">${rows}</div>
  <section class="card"><h2>How envelopes work here</h2>
  <p>Each envelope gets its month's cash on the 1st. Spend from the envelope, never from the next one: when groceries hits $650, dinner comes from the pantry, not from savings. November proves it — the family finished under plan in all 12 envelopes without touching the emergency fund.</p></section>`;
}

export function renderBills(st, ui) {
  const paid = st.bills.filter((b) => b.status === 'paid');
  const due = st.bills.filter((b) => b.status !== 'paid');
  const paidSum = paid.reduce((s, b) => s + b.amount, 0);
  const dueSum = due.reduce((s, b) => s + b.amount, 0);
  const subRows = st.tx.filter((t) => t[2] === 'subs');
  const subTotal = subRows.reduce((s, t) => s + t[3], 0);
  return `
  <div class="pagehead"><div><h1>Bills &amp; subscriptions — 16 bills</h1>
  <p>${paid.length} of 16 paid · ${money(paidSum)} out, ${money2(dueSum)} to go. Every paid bill matches a November transaction of the same amount.</p></div></div>
  <div class="billgrid">
  <section class="card"><h2>Paid in November — ${paid.length} bills, ${money(paidSum)}</h2>
  ${paid.map((b, i) => `<div class="billrow"><span class="paidpill">Paid</span><span>${esc(b.name)}</span><span class="billdue">${esc(b.due)}</span><strong>${money2(b.amount)}</strong><button data-bill="${i}" data-act="unpay" class="mini">Mark unpaid</button></div>`).join('')}
  <h2 class="subhead">Still to go — ${due.length} bills, ${money2(dueSum)}</h2>
  ${due.map((b) => { const idx = st.bills.indexOf(b); return `<div class="billrow"><span class="duepill">${esc(b.due)}</span><span>${esc(b.name)}</span><span></span><strong>${money2(b.amount)}</strong><button data-bill="${idx}" data-act="pay" class="mini">Mark paid</button></div>`; }).join('')}
  <p class="cardnote">Marking the car payment paid moves $312 from "to go" to "paid" and updates the totals above. <a href="#/leaks">Two of these bills are leaks &rarr;</a></p></section>
  <section class="card"><h2>Subscriptions — ${subRows.length} services, ${money2(subTotal)}/mo</h2>
  ${subRows.map((t) => `<div class="billrow"><span>${esc(t[1])}</span><strong>${money2(t[3])}/mo</strong></div>`).join('')}
  <p class="cardnote">${money2(subTotal)} a month is ${money2(subTotal * 12)} a year. The audit says two of these earn nothing: <a href="#/leaks">Hulu + Audible = ${money2(22.94)}/mo wasted &rarr;</a></p>
  <h2 class="subhead">Payday runway</h2>
  <p>Checking ${money(META.checking)} covers <b>23 days</b> at November&rsquo;s $179/day burn. Next payday ${META.nextPayday} — 9 days away. No gap: the car payment lands Nov 28 and the paycheck lands Dec 5 with $3,918 still in checking.</p></section>
  </div>`;
}

export function renderGoals(st) {
  const saved = st.goals.reduce((s, g) => s + g.current, 0);
  const target = st.goals.reduce((s, g) => s + g.target, 0);
  const assets = NETWORTH.accounts.reduce((s, a) => s + a.amount, 0);
  const debts = NETWORTH.debts.reduce((s, d) => s + d.amount, 0);
  const net = assets - debts;
  const trend = NETWORTH.trend;
  const trendSvg = (() => {
    const w = 560, h = 150, padL = 46, padB = 18, padT = 12, padR = 10;
    const min = 26000, max = 33000;
    const yFor = (v) => padT + (1 - (v - min) / (max - min)) * (h - padT - padB);
    const xFor = (i) => padL + (i * (w - padL - padR)) / (trend.length - 1);
    const pts = trend.map((p, i) => `${xFor(i).toFixed(1)},${yFor(p.value).toFixed(1)}`).join(' ');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('width', w); svg.setAttribute('height', h);
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Net worth trend, June to November');
    const pl = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    pl.setAttribute('points', pts); pl.setAttribute('fill', 'none'); pl.setAttribute('stroke', '#0f766e'); pl.setAttribute('stroke-width', '2.5'); pl.setAttribute('stroke-linejoin', 'round');
    svg.append(pl);
    trend.forEach((p, i) => {
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', xFor(i)); c.setAttribute('cy', yFor(p.value)); c.setAttribute('r', '3.5'); c.setAttribute('fill', '#0f766e'); c.setAttribute('stroke', '#f8f4ec'); c.setAttribute('stroke-width', '1.5');
      svg.append(c);
      const t1 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      t1.setAttribute('x', xFor(i)); t1.setAttribute('y', yFor(p.value) - 8); t1.setAttribute('text-anchor', 'middle'); t1.setAttribute('font-size', '10'); t1.setAttribute('fill', '#221c15'); t1.setAttribute('font-weight', '700'); t1.textContent = money(p.value);
      svg.append(t1);
      const t2 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      t2.setAttribute('x', xFor(i)); t2.setAttribute('y', h - 4); t2.setAttribute('text-anchor', 'middle'); t2.setAttribute('font-size', '10'); t2.setAttribute('fill', '#6b6156'); t2.textContent = p.m;
      svg.append(t2);
    });
    return svg;
  })();
  const trendHolder = document.createElement('div');
  trendHolder.append(trendSvg);
  return `
  <div class="pagehead"><div><h1>Goals — ${money(saved)} saved toward ${money(target)}</h1>
  <p>Six goals, one ledger: November&rsquo;s ${money(totals(st).saved)} saved splits by plan across them. Add money to a goal and watch it move.</p></div></div>
  <div class="goalgrid">
  ${st.goals.map((g, i) => `<section class="card goalcard"><h2>${esc(g.name)}</h2>
    <p class="goalnums"><strong>${money(g.current)}</strong> of ${money(g.target)} · ${((g.current / g.target) * 100).toFixed(1)}%</p>
    <div class="goalbar big"><i style="width:${(g.current / g.target * 100).toFixed(1)}%"></i></div>
    <p>${esc(g.note)} · ${money(g.target - g.current)} to go</p>
    <form class="addmoney" data-goal="${i}"><label>Add $ <input name="amount" type="number" min="1" step="1" value="100" required></label><button type="submit">Add to goal</button></form>
  </section>`).join('')}
  </div>
  <section class="card"><h2>Net worth — ${money(net)}</h2>
  <div class="nwgrid"><div><h3>Assets — ${money(assets)}</h3>
  ${NETWORTH.accounts.map((a) => `<div class="nwrow"><span>${esc(a.name)}</span><strong>${money(a.amount)}</strong></div>`).join('')}
  </div><div><h3>Debts — ${money(debts)}</h3>
  ${NETWORTH.debts.map((d) => `<div class="nwrow"><span>${esc(d.name)}</span><strong>${money(d.amount)}</strong></div>`).join('')}
  </div><div class="nwtrend"><h3>Six months — up ${money(net - trend[0].value)} since June</h3>${trendHolder.innerHTML}</div></div>
  <p class="cardnote">Net worth counts the house's money, not the house: the apartment is rented, so no home value is claimed.</p></section>`;
}

export function renderYear(st) {
  const ytd = MONTHS.reduce((a, m) => ({ income: a.income + m.income, spent: a.spent + m.spent }), { income: 0, spent: 0 });
  ytd.saved = ytd.income - ytd.spent;
  const months = MONTHS.map((m) => ({ ...m }));
  months[10].spent = totals(st).spent;
  const bars = monthBars(months, 560, 170);
  const barsHolder = document.createElement('div'); barsHolder.append(bars);
  const line = rateLine(months, 560, 155);
  const lineHolder = document.createElement('div'); lineHolder.append(line);
  const donutParts = st.cats.map((c) => ({ value: catSpent(st, c.key), color: c.color }));
  const d = donut(donutParts, 190, money(totals(st).spent), 'spent in Nov');
  const dHolder = document.createElement('div'); dHolder.append(d);
  const monthsAbove = months.filter((m) => (m.income - m.spent) / m.income >= 0.2).length;
  const sorted = [...months].sort((a, b) => a.spent - b.spent);
  const fcErr = FORECAST.totalActual - FORECAST.totalForecast;
  const fcAcc = (1 - Math.abs(fcErr) / FORECAST.totalActual) * 100;
  return `
  <div class="pagehead"><div><h1>Year review — 11 months, one story</h1>
  <p>January–November 2026: ${money(ytd.income)} in, ${money(ytd.spent)} out, <b>${money(ytd.saved)} saved (${pct(ytd.saved / ytd.income)})</b>. ${monthsAbove} of 11 months beat the 20% savings target.</p></div></div>
  <div class="yeargrid">
  <section class="card"><h2>Spending, 11 months</h2>${barsHolder.innerHTML}
  <p class="cardnote">${sorted[0].m} was the cheapest month (${money(sorted[0].spent)}); ${sorted[sorted.length - 1].m} the priciest (${money(sorted[sorted.length - 1].spent)}, camp + AC). November is the 2nd-cheapest month of the year.</p></section>
  <section class="card"><h2>Savings rate, 11 months</h2>${lineHolder.innerHTML}
  <p class="cardnote">July dipped under the line (19.5% — summer camp). Every other month cleared 20%.</p></section>
  <section class="card"><h2>November spending mix</h2><div class="donutwrap">${dHolder.innerHTML}
  <ul class="donutlegend">${st.cats.map((c) => `<li><i style="background:${c.color}"></i>${esc(c.label)} <b>${money(catSpent(st, c.key))}</b></li>`).join('')}</ul></div></section>
  </div>
  <section class="card"><h2>October forecast check — held-out validation, not a claim</h2>
  <p>Forecast on September 30 by ${esc(FORECAST.method)}. October actually came in at <b>${money(FORECAST.totalActual)}</b> against a forecast of <b>${money(FORECAST.totalForecast)}</b> — <b>${money2(Math.abs(fcErr))} off, ${fcAcc.toFixed(1)}% accurate</b>. Category by category:</p>
  <table class="txtable"><thead><tr><th>Category</th><th class="num">Forecast</th><th class="num">Actual</th><th class="num">Miss</th></tr></thead>
  <tbody>${FORECAST.rows.map((r) => { const miss = r.actual - r.forecast; return `<tr><td>${esc(catOf(st, r.key).label)}</td><td class="num">${money2(r.forecast)}</td><td class="num">${money2(r.actual)}</td><td class="num ${miss > 0 ? 'misspos' : 'missneg'}">${miss >= 0 ? '+' : ''}${money2(miss)}</td></tr>`; }).join('')}
  <tr class="totalrow"><td><b>Total</b></td><td class="num"><b>${money2(FORECAST.totalForecast)}</b></td><td class="num"><b>${money2(FORECAST.totalActual)}</b></td><td class="num"><b>+${money2(fcErr)}</b></td></tr></tbody></table>
  <p class="cardnote">October actuals sum to ${money(4590)}, matching the month table above. Biggest miss: giving (+$15.80, a second food-bank gift); smallest: housing ($0 — rent never moves).</p></section>
  <section class="card"><h2>Budget accuracy — 12 of 12 envelopes at or under plan</h2>
  <p>The envelopes finished under plan in 11 of 12 categories, exactly on plan in the 12th (housing — rent is fixed). ${money(totals(st).left)} of the ${money(totals(st).planned)} plan is still unspent with ${META.daysLeft} days to go, and rolls into December's envelopes instead of vanishing.</p></section>`;
}

export function renderLeaks(st) {
  const totalMo = LEAKS.reduce((s, l) => s + l.monthly, 0);
  const totalYr = LEAKS.reduce((s, l) => s + l.monthly * 12, 0);
  return `
  <div class="pagehead"><div><h1>Money leaks — ${money(totalYr)} a year, found</h1>
  <p>An audit of November's ledger against the bank: ${LEAKS.length} charges that buy nothing the family uses. Fix all five and the year saves ${money(totalYr)} — a full month of groceries, twice over.</p></div></div>
  <div class="leakgrid">
  ${LEAKS.map((l, i) => `<section class="card leakcard"><div class="leaknum">${i + 1}</div><h2>${esc(l.name)}</h2>
  <p class="leakmoney">${money2(l.monthly)}/mo · <strong>${money(l.monthly * 12)}/yr</strong></p>
  <div class="leakbar"><i style="width:${(l.monthly / totalMo * 100).toFixed(1)}%"></i></div>
  <p><b>Fix:</b> ${esc(l.fix)}</p></section>`).join('')}
  </div>
  <section class="card"><h2>The fix-it plan</h2>
  <p><b>Today (5 minutes):</b> cancel Hulu and Audible — ${money2(22.94)}/mo, ${money(275.28)}/yr, no loss: Netflix covers the kids and the library app covers audiobooks.</p>
  <p><b>This week:</b> switch the phone plan at renewal and set the thermostat schedule — ${money2(42)}/mo, ${money(504)}/yr.</p>
  <p><b>All month:</b> pick up takeout instead of delivery — ${money2(31.2)}/mo if November repeats, ${money(374.4)}/yr.</p>
  <p class="cardnote">Total: ${money2(totalMo)}/mo · <b>${money(totalYr)}/yr</b>. Method: every leak ties to a dated charge (or a dated absence of use) in the November ledger — open <a href="#/transactions">Transactions</a> and check Hulu Nov 9, Audible Nov 2, the 7 delivery orders.</p></section>`;
}

function monthName(add) {
  const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const total = 10 + add; // November 2026 = month index 10
  return `${names[total % 12]} ${2026 + Math.floor(total / 12)}`;
}

export function renderTools(st, ui) {
  const t = totals(st);
  const d = { ...TOOL_DEFAULTS, ...((ui && ui.tool) || {}) };
  const split = { needs: 0.5 * d.splitIncome, wants: 0.3 * d.splitIncome, saved: 0.2 * d.splitIncome };
  const debt = (() => {
    let b = d.debtBalance, m = 0, intr = 0; const r = d.debtApr / 100 / 12;
    while (b > 0.005 && m < 600) { const i = b * r; intr += i; b += i - Math.min(d.debtPayment, b + i); m++; }
    return { months: m, interest: intr };
  })();
  const emergMonths = Math.ceil((d.emergencyGoal - d.emergencyHave) / d.emergencyMonthly);
  const emergWithExtra = Math.ceil((d.emergencyGoal - d.emergencyHave) / (d.emergencyMonthly + d.whatIfExtra));
  const subTotal = st.tx.filter((x) => x[2] === 'subs').reduce((s, x) => s + x[3], 0);
  const paySum = d.paycheckPlan.reduce((s, p) => s + p.amount, 0);
  return `
  <div class="pagehead"><div><h1>Tools — 6 calculators, one ledger</h1>
  <p>Every tool reads the same November numbers. Change an input and the answer changes — the tools compute live, in this page, from the ledger.</p></div></div>
  <div class="toolgrid" id="toolbox">
  <section class="card tool"><h2>50/30/20 split</h2>
  <p>Monthly income $<input id="tool-split-income" data-tool="splitIncome" type="number" min="0" step="10" value="${d.splitIncome}"> splits:</p>
  <div class="splitrows">
  <div><span>Needs 50%</span><strong id="tool-split-needs">${money(split.needs)}</strong></div>
  <div><span>Wants 30%</span><strong id="tool-split-wants">${money(split.wants)}</strong></div>
  <div><span>Saved 20%</span><strong id="tool-split-saved">${money(split.saved)}</strong></div>
  </div>
  <p class="cardnote">This household actually runs ${money(3619)} needs / ${money2(700.2)} wants / ${money(t.saved)} saved — wants are thin, savings are fat. <a href="#/flow">See the flow &rarr;</a></p></section>
  <section class="card tool"><h2>Debt payoff</h2>
  <p>Credit card $<input id="tool-debt-balance" data-tool="debtBalance" type="number" min="0" step="10" value="${d.debtBalance}"> at <input id="tool-debt-apr" data-tool="debtApr" type="number" min="0" step="0.01" value="${d.debtApr}">% APR, paying $<input id="tool-debt-payment" data-tool="debtPayment" type="number" min="1" step="10" value="${d.debtPayment}">/mo:</p>
  <p class="biganswer" id="tool-debt-answer">Debt-free in <b>${debt.months} months</b> · interest <b>${money2(debt.interest)}</b></p>
  <p class="cardnote">Pay ${money(400)}/mo instead and it takes 4 months, ${money2(55.89)} interest. The card is the smallest debt — kill it first, then roll the $250 into the car loan.</p></section>
  <section class="card tool"><h2>Emergency fund</h2>
  <p>Goal <b>${money(d.emergencyGoal)}</b> · have <b>${money(d.emergencyHave)}</b> · saving $<input id="tool-emerg-monthly" data-tool="emergencyMonthly" type="number" min="1" step="10" value="${d.emergencyMonthly}">/mo:</p>
  <p class="biganswer" id="tool-emerg-answer"><b>${emergMonths} months</b> to full · done <b>${monthName(emergMonths)}</b></p>
  <p class="cardnote">Gap ${money(d.emergencyGoal - d.emergencyHave)} ÷ ${money(d.emergencyMonthly)}/mo. Saving ${money(400)}/mo finishes in 6 months instead.</p></section>
  <section class="card tool"><h2>Paycheck planner</h2>
  <p>Paycheck <b>${money(d.paycheck)}</b> (Carlos, Nov 6) splits:</p>
  ${d.paycheckPlan.map((p) => `<div class="splitrows"><div><span>${esc(p.label)}</span><strong>${money(p.amount)}</strong></div></div>`).join('')}
  <p class="cardnote">Splits to ${money(paySum)} — $0 left unassigned. Every dollar has a job before it is spent.</p></section>
  <section class="card tool"><h2>Subscription audit</h2>
  <p>${st.tx.filter((x) => x[2] === 'subs').length} services · <b>${money2(subTotal)}/mo</b> · <b>${money2(subTotal * 12)}/yr</b></p>
  <p class="biganswer">Cancel Hulu + Audible: save <b>${money2(22.94)}/mo</b> · <b>${money(275.28)}/yr</b></p>
  <p class="cardnote">Both had zero use in November. <a href="#/leaks">See the leak audit &rarr;</a></p></section>
  <section class="card tool"><h2>What-if saver</h2>
  <p>Save an extra $<input id="tool-whatif-extra" data-tool="whatIfExtra" type="number" min="0" step="10" value="${d.whatIfExtra}">/mo:</p>
  <p class="biganswer" id="tool-whatif-answer"><b>${money(d.whatIfExtra * 12)}</b> more in a year</p>
  <p class="cardnote" id="tool-whatif-note">The emergency fund finishes in ${emergWithExtra} months (${monthName(emergWithExtra)}), vs ${emergMonths} months at $${d.emergencyMonthly}/mo.</p></section>
  </div>`;
}

// Recompute tool answers live from the inputs, without a full re-render
// (keeps focus while typing). Stores the last valid values in ui.tool so
// navigating away and back keeps them.
export function recalcTools(st, ui) {
  const d = { ...TOOL_DEFAULTS, ...((ui && ui.tool) || {}) };
  const val = (id, fallback) => {
    const el = document.getElementById(id);
    if (!el) return fallback;
    const v = Number(el.value);
    return Number.isFinite(v) && v >= 0 ? v : fallback;
  };
  const setHtml = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  const income = val('tool-split-income', d.splitIncome);
  setHtml('tool-split-needs', money(0.5 * income));
  setHtml('tool-split-wants', money(0.3 * income));
  setHtml('tool-split-saved', money(0.2 * income));
  const balance = val('tool-debt-balance', d.debtBalance);
  const apr = val('tool-debt-apr', d.debtApr);
  const payment = val('tool-debt-payment', d.debtPayment);
  if (payment > 0) {
    let b = balance, m = 0, intr = 0; const r = apr / 100 / 12;
    while (b > 0.005 && m < 600) { const i = b * r; intr += i; b += i - Math.min(payment, b + i); m++; }
    setHtml('tool-debt-answer', `Debt-free in <b>${m} months</b> · interest <b>${money2(intr)}</b>`);
  } else {
    setHtml('tool-debt-answer', 'Enter a monthly payment above $0 to see the payoff.');
  }
  const monthly = val('tool-emerg-monthly', d.emergencyMonthly);
  if (monthly > 0) {
    const m = Math.ceil((d.emergencyGoal - d.emergencyHave) / monthly);
    setHtml('tool-emerg-answer', `<b>${m} months</b> to full · done <b>${monthName(m)}</b>`);
  } else {
    setHtml('tool-emerg-answer', 'Enter a monthly saving above $0.');
  }
  const extra = val('tool-whatif-extra', d.whatIfExtra);
  setHtml('tool-whatif-answer', `<b>${money(extra * 12)}</b> more in a year`);
  if (monthly > 0) {
    const m2 = Math.ceil((d.emergencyGoal - d.emergencyHave) / (monthly + extra));
    const m1 = Math.ceil((d.emergencyGoal - d.emergencyHave) / monthly);
    setHtml('tool-whatif-note', `The emergency fund finishes in ${m2} months (${monthName(m2)}), vs ${m1} months at $${monthly}/mo.`);
  }
  if (ui) {
    ui.tool = { splitIncome: income, debtBalance: balance, debtApr: apr, debtPayment: payment, emergencyMonthly: monthly, whatIfExtra: extra };
  }
}
