# homecents-r3

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/dftaufiq/homecents-r3/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/dftaufiq/homecents-r3/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

HomeCents — a working household budget site for the fictional Alvarez family of Phoenix, November 2026, built around one idea: every dollar has a job. A dashboard with a money-flow river (November's $6,940 traced from paycheck to envelope), 74 transactions with search and add, 12 zero-based envelopes, 16 bills and subscriptions with a payday runway, 6 savings goals with net worth ($31,720), an 11-month Year Review with a held-out forecast check (October: $4,565 forecast vs $4,590 actual, 99.5% accurate), a money-leak audit worth $1,154 a year, and six calculators (50/30/20, debt payoff, emergency fund, paycheck planner, subscription audit, what-if saver). Every figure is computed from one ledger — income $6,940, spent $4,657, saved $2,283 (32.9%); year to date $76,340 in, $55,937 out, $20,403 saved (26.7%). Static files only, no build step, no network; the first load is a tiny bootstrap and the ledger arrives a moment later by dynamic import.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — Dashboard, Money Flow, Transactions, Envelopes, Bills &amp; Subscriptions, Goals, Year Review, Money Leaks and Tools are all hash routes in the top nav.

---

<sub>Entered on [make.fun](https://make.fun/?ref=bqc0tvks&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
