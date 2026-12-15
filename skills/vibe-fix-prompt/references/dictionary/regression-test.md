---
term: regression test
slug: regression-test
aliases: [regression testing, non-regression test]
fields: [testing-debugging, vibe-coding, backend-database, frontend-ui]
topics: [test-reliability, bug-fixing]
level: beginner
short_definition: A test kept in the suite to prove that a previously fixed bug or working behavior has not broken again after new changes.
example_prompt: "Fix the timezone bug in src/schedule.ts and add a regression test in src/schedule.test.ts that fails before the fix and passes after it."
vague_phrases:
  - add a test so this bug never comes back
  - make sure our fix did not break old features
  - lock in this bug fix with a test
ai_mistake: When fixing a bug, an AI often edits the production code and stops without adding a regression test, allowing a later refactor to silently reintroduce the exact same bug.
related: [reproduce, unit-test, snapshot-test, edge-case]
confused_with:
  - slug: smoke-test
    difference: A regression test locks in specific working behaviors and past bug fixes, while a smoke test only checks broadly that the build boots and basic paths run.
english_example: "Before we ship the fix, write a regression test for issue #412 so we notice if it comes back."
sources:
  - title: "Wikipedia: Regression testing"
    url: "https://en.wikipedia.org/wiki/Regression_testing"
    supports: "definition; why old bugs re-emerge after changes; practice of recording a test that exposes a fixed bug and re-running it on future changes"
status: reviewed
updated: 2026-12-15
---

## Explanation
A regression test checks that something that used to work still works after you change the code.
Often, when you fix a bug, you add a regression test for that exact failure so the suite catches it if the bug comes back.
It is like adding a line to a pilot's checklist after an incident, so the next crew checks for the same problem.

## Why it exists
Software changes constantly: a refactor, a merge conflict, or a fix in one file can quietly undo a fix made months ago in another.
Humans cannot remember every past bug or manually re-check every old feature before every commit.
Keeping a regression test for each fixed bug turns past pain into a permanent, automatic guard.

## Where the name comes from
"Regression" is everyday English for slipping backward to a worse or earlier state.
In software testing, a feature that stops working after an update is called a regression, so tests that catch backward steps are called regression tests; the exact first coinage is not documented.

## When prompting AI
Whenever you ask an AI to fix a bug, add "and write a regression test that reproduces the bug first."
Ask the AI to run the new test before applying the fix (or prove it fails without the fix) so you know the test really guards that bug.
