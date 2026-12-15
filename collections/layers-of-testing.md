---
title: Layers of testing
slug: layers-of-testing
summary: From a single assertion to the full test pyramid, how automated tests fit together without slowing you down.
level: beginner
terms: [assertion, fixture, unit-test, test-double, integration-test, end-to-end-test, test-pyramid]
status: reviewed
updated: 2026-12-15
---

Most automated test suites use the same small parts, arranged in layers. This set walks from the smallest building block to the whole strategy, in order.
Start with what makes a test check anything at all (assertion) and how to set up clean, repeatable starting state (fixture).
Next, build fast isolated checks (unit test) and learn how to replace slow external dependencies (test double).
Then widen the scope to real boundaries between components (integration test) and full user journeys (end-to-end test).
Finish with the rule of thumb for balancing how many tests belong in each layer (test pyramid).
