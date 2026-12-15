---
title: Keep code clean
slug: keep-code-clean
summary: Design rules you can name in a prompt so AI code stays easy to change.
level: intermediate
terms: [separation-of-concerns, single-source-of-truth, dry, yagni, pure-function, side-effect, make-illegal-states-unrepresentable]
path: { track: backend, step: 4 }
status: reviewed
updated: 2026-12-15
---

Separation of concerns and a single source of truth decide where code and data live. DRY and YAGNI keep AI from duplicating or over-building.
Pure functions and side effects explain what is easy to test. Making illegal states unrepresentable is the strongest of these: the types stop the bug before it runs.
