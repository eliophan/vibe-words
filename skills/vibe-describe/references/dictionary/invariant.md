---
term: invariant
slug: invariant
aliases: []
fields: [testing-debugging, backend-database, vibe-coding]
topics: [correctness, generative-testing]
level: intermediate
short_definition: A condition that should stay true throughout a defined part of a program's run, such as every loop step or every change to an object.
example_prompt: "List every invariant for the Wallet class in src/wallet.ts (such as balance >= 0 and ledger sum equals balance) and write property-based tests that check them after random sequences of deposits and withdrawals."
vague_phrases:
  - something that must never be broken in our data
  - a rule that always has to stay true
  - make sure the balance can never go negative
ai_mistake: Without explicit invariants named in the prompt, an AI may fix one method while leaving another code path (like a refund or retry) able to break the rule.
related: [property-based-test, counterexample, edge-case]
confused_with:
  - slug: assertion
    difference: An invariant is a rule that must stay true across an entire object, loop, or system, while an assertion is a single check written at one line in code or a test.
english_example: "Our core invariant is that every completed transfer debits one account and credits another by the exact same amount."
sources:
  - title: "Wikipedia: Invariant (mathematics)"
    url: "https://en.wikipedia.org/wiki/Invariant_(mathematics)"
    supports: "mathematical meaning; computer-science meaning, including loop and class invariants, and assertions that make invariants explicit"
status: reviewed
updated: 2026-12-15
---

## Explanation
An invariant is a rule that must stay true after every action that changes your data or system.
For example, in a shopping cart, the total price must always equal the sum of its items, and an account balance must never drop below zero.
It is like the rule in double-entry bookkeeping that debits and credits must always balance after every transaction.

## Why it exists
Many bugs happen when code changes state in one place and forgets to update related state somewhere else.
If rules stay only in developers' heads, different functions slowly drift out of sync and produce impossible states like negative inventory or orphaned orders.
Writing invariants down explicitly lets you enforce them in types, database constraints, assertions, and property-based tests.

## Where the name comes from
"Invariant" combines the prefix *in-* ("not") and *variant* ("changing")—literally something that does not change.
Mathematics uses the word for a property that stays the same under transformations.
Computer science uses it for a condition that holds during a phase of a program's run.
The cited source does not say when programmers first used it.

## When prompting AI
Ask the AI to "list every implicit invariant" in a module before refactoring it, or state your invariants up front as hard rules.
Then ask it to enforce those invariants at boundaries (types, database checks, or tests) so no code path can violate them silently.
