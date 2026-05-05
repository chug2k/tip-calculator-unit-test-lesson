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
- **Emergency reset:** `git restore src/ tests/` returns everything to the starting state.

## Demo 6 — exact instructor playbook (read this before running the workshop)

Demo 6 only works if Claude generates a specific API shape. Pin it down.

**Step 1 — feature prompt (give to Claude Code verbatim):**

> Update `src/split.ts`. Add a third positional parameter `applyGroupDiscount` (default `false`) to `splitBill`. When `applyGroupDiscount === true` AND `people >= 6`, return the per-person amount with a 5% discount applied: `Math.round((total / people) * 0.95 * 100) / 100`. Don't change the existing two-argument behavior. Don't modify any other file.

**Step 2 — tests prompt:**

> Read `src/split.ts` and add tests in `tests/split.test.ts` for the new `applyGroupDiscount` parameter. Cover: 5 people with discount enabled (no discount applied — boundary), 6 people with discount enabled (discount applied), and the existing 4-people two-argument case still passes.

**Step 3 — wire it into receipts (instructor types this manually after critiquing Claude's tests):**

In `src/receipt.ts`, change:
```ts
const perPerson = splitBill(total, people);
```
to:
```ts
const perPerson = splitBill(total, people, true);
```

**Step 4 — add the integration test (instructor types this manually):**

Add to `tests/receipt.test.ts`:
```ts
it('applies 5% group discount when 6+ people split', () => {
  const items = [{ name: 'Pizza', price: 60 }];
  const result = calculateReceipt(items, 0, '', 6);
  expect(result.perPerson).toBe(9.5); // 60 / 6 = 10, with 5% off = 9.5
});
```

Run `npm test` — all green.

**Step 5 — introduce the bug (the demo moment):**

In `src/receipt.ts`, change:
```ts
const perPerson = splitBill(total, people, true);
```
to:
```ts
const perPerson = splitBill(total, people);   // bug: lost the third arg
```

`split.test.ts` stays green (function works in isolation).
`receipt.test.ts` "applies 5% group discount" test goes red (perPerson is 10, expected 9.5).

That's the integration catch.

Revert. Done.

## Workshop timeline alignment

| Time | Phase | File(s) |
|---|---|---|
| 0:08–0:18 | First green run + demo 1 | `tip.test.ts`, `src/tip.ts` |
| 0:18–0:35 | Fill-in round 1 + demo 3 | `tests/split.test.ts`, `src/split.ts` |
| 0:35–0:55 | Fill-in round 2 + demo 4 | `tests/currency.test.ts`, `src/currency.ts` |
| 0:55–1:25 | New feature + Claude + demos 5, 6 | `src/split.ts`, `src/receipt.ts`, all test files |
| 1:25–1:30 | Wrap | — |

Full curriculum + script lives in the Notion subpage **Unit Testing Workshop — Session 1**.
