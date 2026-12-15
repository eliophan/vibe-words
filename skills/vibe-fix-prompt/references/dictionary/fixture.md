---
term: fixture
slug: fixture
aliases: [test fixture]
fields: [testing-debugging, backend-database, frontend-ui, vibe-coding]
topics: [automated-testing, test-isolation]
level: beginner
short_definition: A known, repeatable setup of data, files, or environment state that a test starts from, often reset or removed afterward.
example_prompt: "Create a reusable fixture in tests/fixtures/invoice.ts that builds a valid customer and two line items, and reset the test database before each test."
vague_phrases:
  - set up sample data for the tests
  - prepare the test state before each test
  - reusable test input files
ai_mistake: Without clean fixtures, an AI often shares one mutable sample object across tests, causing later tests to fail when an earlier test modifies it.
related: [unit-test, integration-test, test-double, flaky-test]
english_example: "Each test loads a fresh user fixture so changes in one test never leak into the next."
sources:
  - title: "Wikipedia: Test fixture"
    url: "https://en.wikipedia.org/wiki/Test_fixture"
    supports: "definition in software and electronics; physical device holding an item under test in place for consistent testing"
status: reviewed
updated: 2026-12-15
---

## Explanation
A fixture is the known, repeatable starting setup a test needs before it runs: sample database rows, JSON files, logged-in users, or temporary folders.
After the test finishes, the fixture is torn down or reset so the next test starts from a clean slate.
It is like a stage crew resetting every chair and prop to the exact same mark before each performance.

## Why it exists
Tests need realistic inputs and state, but if tests share live or leftover data, their results depend on the order they run in.
Copy-pasting setup code into every test also makes the suite noisy and painful to update when a data schema changes.
Fixtures give every test an isolated, predictable starting point while keeping setup code in one reusable place.

## Where the name comes from
In electronics, a test fixture is a device that holds the item under test in place so it receives the same controlled test signals each time.
In software, the word names the known state a test starts from.
The cited source lists both uses but does not say when software took the word.

## Example
```ts
// Factory fixture: returns a fresh object for every test.
export function makeUser(overrides = {}) {
  return { id: 'u1', role: 'member', active: true, ...overrides };
}
```

## When prompting AI
Ask for "isolated fixtures" or "fixture factory functions" that create fresh data per test instead of shared global constants.
Tell the AI where to put fixture files (such as `tests/fixtures/`) and how teardown should clean up temp files or database rows.
