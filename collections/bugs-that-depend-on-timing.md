---
title: Bugs that depend on timing
slug: bugs-that-depend-on-timing
summary: How timing can change a result, block tasks, or make a test pass and fail across runs.
level: intermediate
terms: [race-condition, deadlock, flaky-test]
status: reviewed
updated: 2026-12-15
---

Start with a race condition, where the order of events can change the result.
Then learn how a cycle of waiting can block tasks in a deadlock.
Finish with flaky tests, which can be a clue to timing trouble in the code or the test. Shared state and unreliable services can also make tests flaky.
