---
title: Check what the AI changed
slug: test-what-ai-writes
summary: Read the patch and give the agent checks that show the behavior works.
level: beginner
terms: [git-diff, lint-check, type-check, unit-test, integration-test, end-to-end-test, regression-test, flaky-test]
path: { track: core, step: 4 }
status: reviewed
updated: 2026-12-15
---

Read the diff before accepting a change. Run lint and type checks, then run the test that can observe the behavior. If the task fixed a bug, keep a regression test that fails when the bug returns.
