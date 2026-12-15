---
term: "fragile test"
slug: fragile-test
aliases: ["brittle test"]
fields: ["testing-debugging"]
topics: ["test-reliability", "test-design"]
level: intermediate
short_definition: "A test that breaks when code changes in ways that should not affect what the test checks, such as renames or layout changes."
example_prompt: "The test in tests/profile.test.ts is a fragile test: it breaks every time we change a CSS class name. Rewrite it to find elements by role and visible text, and show that renaming the classes no longer fails it."
vague_phrases:
  - "the tests break every time I change something small"
  - "tests fail but the app still works"
  - "a rename broke twenty tests"
ai_mistake: "An AI fixes a fragile test by updating the exact string it matched, so the next harmless change breaks it again."
related: ["flaky-test", "test-double", "snapshot-test", "refactoring", "test-like-a-user"]
confused_with:
  - slug: flaky-test
    difference: "A fragile test fails when the code changes in a harmless way; a flaky test fails on the same code between runs."
sources:
  - title: "xUnit Patterns: Fragile Test"
    url: "http://xunitpatterns.com/Fragile%20Test.html"
    supports: "a test fails to compile or run when the system under test is changed in ways that do not affect the part the test is exercising"
status: reviewed
updated: 2026-12-16
---

## Explanation
A fragile test fails even though the behavior it is about did not change. It was tied to details that moved.
It is like a lock that only opens with a key cut for one old door frame.

## Why it exists
Tests that depend on private structure, exact text, or the order of things break on every change. Then people stop trusting the suite or stop changing code.
The root cause is that the test checks how the code is built, not what it does for its users.

## Where the name comes from
Fragile means easy to break. The pattern name is from the xUnit Patterns collection of test smells.
The cited page does not say who first used it.

## When prompting AI
Say what the test should be about, such as visible behavior, and what is allowed to change, such as class names or internals.
Ask the AI to prove the fix by making a harmless change and showing the test still passes.
