// HomeCents app — hash router + interactions. One shared state (a mutable
// copy of the ledger); every page reads it, so an edit anywhere updates
// every number everywhere.
import { freshState } from './views.js';
import {
  renderDashboard, renderFlow, renderTransactions, renderEnvelopes,
  renderBills, renderGoals, renderYear, renderLeaks, renderTools, recalcTools,
} from './views.js';

const state = freshState();
const ui = { q: '', filter: 'all' };

const ROUTES = {
  '': { fn: renderDashboard, title: 'Dashboard' },
  flow: { fn: renderFlow, title: 'Money Flow' },
  transactions: { fn: renderTransactions, title: 'Transactions' },
  envelopes: { fn: renderEnvelopes, title: 'Envelopes' },
  bills: { fn: renderBills, title: 'Bills & Subscriptions' },
  goals: { fn: renderGoals, title: 'Goals' },
  year: { fn: renderYear, title: 'Year Review' },
  leaks: { fn: renderLeaks, title: 'Money Leaks' },
  tools: { fn: renderTools, title: 'Tools' },
};

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, '').split('?')[0];
  return ROUTES[hash] ? hash : '';
}

function render() {
  const route = currentRoute();
  const app = document.getElementById('app');
  const page = ROUTES[route];
  app.innerHTML = page.fn(state, ui);
  document.title = `HomeCents — ${page.title} · Alvarez family, November 2026`;
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const key = a.getAttribute('data-nav');
    const on = (route === '' && key === 'dashboard') || key === route;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  wire(route);
  window.__ready = true;
}

function wire(route) {
  if (route === 'transactions') {
    const search = document.getElementById('txsearch');
    const filter = document.getElementById('txfilter');
    if (search) {
      search.addEventListener('input', () => {
        ui.q = search.value;
        const pos = search.selectionStart;
        render();
        const again = document.getElementById('txsearch');
        if (again) { again.focus(); again.setSelectionRange(pos, pos); }
      });
    }
    if (filter) filter.addEventListener('change', () => { ui.filter = filter.value; render(); });
    const form = document.getElementById('addtx');
    if (form) {
      form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const fd = new FormData(form);
        const day = Math.max(1, Math.min(30, Number(fd.get('day')) || 26));
        const merchant = String(fd.get('merchant') || 'New purchase').trim();
        const cat = String(fd.get('cat'));
        const amount = Math.round(Number(fd.get('amount') || 0) * 100) / 100;
        if (!merchant || !(amount > 0)) return;
        state.tx.push([day, merchant, cat, amount]);
        render();
      });
    }
  }
  if (route === 'bills') {
    document.querySelectorAll('[data-bill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-bill'));
        const act = btn.getAttribute('data-act');
        if (state.bills[i]) state.bills[i].status = act === 'pay' ? 'paid' : 'due';
        render();
      });
    });
  }
  if (route === 'tools') {
    document.querySelectorAll('#toolbox input[data-tool]').forEach((inp) => {
      inp.addEventListener('input', () => recalcTools(state, ui));
    });
  }
  if (route === 'goals') {
    document.querySelectorAll('.addmoney').forEach((form) => {
      form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const i = Number(form.getAttribute('data-goal'));
        const amt = Math.round(Number(new FormData(form).get('amount') || 0));
        if (state.goals[i] && amt > 0) state.goals[i].current += amt;
        render();
      });
    });
  }
}

export function start() {
  window.addEventListener('hashchange', render);
  render();
}
