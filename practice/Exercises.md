# Two intentionally failing exercises

These are tiny offline interview fixtures. They require only Node.js. The code uses JavaScript modules so the first week requires no TypeScript build or blockchain tooling. Write your own TypeScript interface for each function as part of your answer. Keep the public behavior under test when repairing the sample.

## Day 7 · Predict before running

**Amounts.** Convert a nonnegative decimal string into six-decimal base units. Accept digits with an optional decimal point followed by one to six digits. Reject scientific notation, whitespace, signs, excess fractional precision and empty input. No implicit rounding is allowed. Choose an exact representation for integer output. Calculate the expected answer for 4.015 by hand and explain how you would serialize it over HTTP.

**Delivery.** A small fixture supplies validated, canonical transfers for one asset. An observation can repeat. A transaction can contain multiple transfers. Identifiers can overlap across networks. Compute the exact integer total across this artificial batch. Each row has a chain ID, block identity, transaction ID, log index and integer amount string. Sketch a second fixture with a legitimate duplicate amount.

Write down what will happen before inspecting the implementations. A failing exercise is expected. Leave at least one debugging case or a fresh variant for day 26.

## Day 26 · Debug and review

From the project root, run the chosen file and read the relevant assertion.

```text
node --test practice/amount.test.mjs
node --test practice/replay.test.mjs
```

1. Explain the earliest wrong assumption. Write a new regression example that would fail for the same reason.
2. Fix the smallest responsible change. Keep the existing checks. Re-run the test file and show the evidence to your coach.
3. Ask for a plausible alternative patch. Review it against your counterexample and explain one release risk.
4. Extend the design orally. How should a service handle a removed log, conflicting duplicate or restart? This exercise does not provide a database or detect chain reorganizations.

These files are disposable practice code. Keep the original ZIP if you want a fresh copy. A green fixture suite provides no evidence of real network settlement.
