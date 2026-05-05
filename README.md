# Tip Calculator — Unit Testing Workshop Sandbox

A pure-function library used as the live sandbox for **Session 1 of the Unit Testing Workshop**. Five tiny functions, no UI, no DB, no network. Domain-free — everyone has split a restaurant bill.

## Setup

```bash
npm install
npm test           # vitest in watch mode
```

Node 20+ required.

## Repo layout

```
src/
  tip.ts        ← calculateTip(subtotal, percent)
  split.ts      ← splitBill(total, people)
  currency.ts   ← formatCurrency(amount, currency)   ⚠ ships with a deliberate bug
  discount.ts   ← applyDiscount(subtotal, code)
  receipt.ts    ← calculateReceipt(items, tip, code, people) — composes the above

tests/
  tip.test.ts        ← fully written. all green at start. used in demo moment 1
  split.test.ts      ← scaffolded, 3 TODOs. starts as describe.skip
  currency.test.ts   ← parameterized, 3 row TODOs. starts as describe.skip
  discount.test.ts   ← toEqual example, multiple TODOs. starts as describe.skip
  receipt.test.ts    ← integration-ish, fully written. used in demo moment 6
```

## Instructor notes

- **DO NOT pre-fix `currency.ts`.** It ships with `Math.floor` for VND on purpose. Participants discover the bug in demo moment 4 when their parameterized test for `1234.5 VND → '₫1,235'` goes red. After they find it, change `Math.floor` to `Math.round` on the line marked `// DEMO BUG TARGET`.
- **`split.test.ts`, `currency.test.ts`, `discount.test.ts` start with `describe.skip`.** Remove `.skip` when each round begins. This keeps the very first `npm test` run all-green.
- **Demo moment 6 (receipt.ts integration bug):** during the workshop, after Claude scaffolds the new `groupDiscount` feature, you'll have updated `splitBill` to take an `applyGroupDiscount: true` parameter, updated `receipt.ts` to pass it for 6+ people, and added a 6-person test in `receipt.test.ts`. To trigger the bug: comment out the line in `receipt.ts` that passes `applyGroupDiscount: true`. The unit test for `splitBill` stays green, the integration test in `receipt.test.ts` goes red.
- **Emergency reset:** `git restore src/ tests/` returns everything to the starting state.

## Workshop timeline alignment

| Time | Phase | File(s) |
|---|---|---|
| 0:08–0:18 | First green run + demo 1 | `tip.test.ts`, `src/tip.ts` |
| 0:18–0:35 | Fill-in round 1 + demo 3 | `tests/split.test.ts`, `src/split.ts` |
| 0:35–0:55 | Fill-in round 2 + demo 4 | `tests/currency.test.ts`, `src/currency.ts` |
| 0:55–1:25 | New feature + Claude + demos 5, 6 | `src/split.ts`, `src/receipt.ts`, all test files |
| 1:25–1:30 | Wrap | — |

Full curriculum + script lives in the Notion subpage **Unit Testing Workshop — Session 1**.
