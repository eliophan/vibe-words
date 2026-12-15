---
term: assertion
slug: assertion
aliases: [assert]
fields: [testing-debugging, backend-database, frontend-ui, vibe-coding]
topics: [automated-testing, correctness]
level: beginner
short_definition: A check in code or a test that states a condition must be true at that point and reports a failure if it is not.
example_prompt: "Add explicit assertions in tests/cart.test.ts checking the exact total, tax amount, and item count instead of only checking that the result is truthy."
vague_phrases:
  - check that the output equals this value
  - make the test fail if this is wrong
  - verify the result in the test
ai_mistake: When writing tests quickly, an AI often writes loose assertions like `expect(res).toBeDefined()` that pass even when the function returns wrong data.
related: [unit-test, fixture, edge-case, code-coverage]
confused_with:
  - slug: invariant
    difference: An assertion is a single check placed at one line in code or a test, while an invariant is a rule that must stay true across an entire structure or lifecycle.
english_example: "The test ran the checkout function without any assertion, so it passed even when the total was zero."
sources:
  - title: "Wikipedia: Assertion (software development)"
    url: "https://en.wikipedia.org/wiki/Assertion_(software_development)"
    supports: "definition; 1947 von Neumann and Goldstine 'assertion box' in flow diagrams and Alan Turing's 1949 talk 'Checking a Large Routine'"
status: reviewed
updated: 2026-12-15
---

## Explanation
An assertion is a check you write in a test or program that says "this condition must be true right here; if not, stop and fail."
In tests, assertions compare what your code produced against what you expected, like `expect(total).toBe(50)`.
It is like a checkpoint inspector at a factory who stops the conveyor belt the moment a part does not match the blueprint.

## Why it exists
Running code in a test proves only that it did not crash.
Without explicit assertions, a function can silently return wrong numbers, empty arrays, or corrupted data while the test still reports green.
Assertions turn silent wrong answers into loud, immediate failures at the exact line where reality broke from expectation.

## Where the name comes from
"Assert" comes from everyday English meaning to state firmly that something is true.
In computing, John von Neumann and Herman Goldstine used "assertion box" in their 1947 flow diagrams for the IAS machine, and Alan Turing promoted using assertions to check programs in his 1949 Cambridge talk "Checking a Large Routine".

## Example
```ts
const total = sumCart([{ price: 20 }, { price: 30 }]);
// Assertion: fail immediately if total is not 50.
expect(total).toBe(50);
```

## When prompting AI
Ask for "specific assertions" on exact values, error messages, and side effects rather than generic truthy checks.
If a test suite feels too easy to pass, tell the AI to review every test file and flag tests with missing or weak assertions.
