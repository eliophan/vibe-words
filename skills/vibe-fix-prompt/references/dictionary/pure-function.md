---
term: pure function
slug: pure-function
aliases: [pure functions]
fields: [vibe-coding, frontend-ui, testing-debugging]
topics: [functional-programming, testability]
level: beginner
short_definition: A function that always returns the same result for the same inputs and changes nothing outside itself.
example_prompt: "Rewrite calculateDiscount as a pure function: it takes cart and today's date as arguments, reads no globals and no Date.now(), and returns the discount without mutating the cart."
vague_phrases:
  - the same input gives different results
  - the function changes things behind my back
  - it's hard to unit test
ai_mistake: An AI often writes helpers that read the current time, global config or mutate their arguments, so the function cannot be tested without setup.
related: [side-effect, immutability, idempotent]
confused_with:
  - slug: side-effect
    difference: A pure function is defined by having no side effects and depending only on its inputs; a side effect is the outside change that makes a function impure.
english_example: "Keep the pricing logic pure and do the database write in the caller."
sources:
  - title: "Wikipedia: Pure function"
    url: "https://en.wikipedia.org/wiki/Pure_function"
    supports: "two properties: identical return values for identical arguments, and no side effects"
status: reviewed
updated: 2026-12-15
---

## Explanation
Put the same numbers in, always get the same answer out, and nothing else in the world changes.
Like a calculator's square-root button: pressing it never charges your card or changes the date.

## Why it exists
A function that secretly depends on the clock, a global, or a database gives different answers at different times, and a function that changes outside state leaves traces you must track.
The root problem is hidden inputs and hidden outputs. Pure functions have only the visible ones, so they are easy to test, reuse, cache and run in parallel.

## Where the name comes from
"Pure" is used in the sense of unmixed: only a calculation, with nothing else mixed in. In functional programming, pure is the opposite of "impure", the label for functions with side effects.
The sources I opened do not say who first used "pure function", so only the plain meaning is given here.

## Example
```ts
const total = (prices: number[]) => prices.reduce((a, b) => a + b, 0); // pure
let sum = 0;
const add = (p: number) => { sum += p; }; // impure: changes outside state
```

## When prompting AI
Ask for the logic as a pure function and list what must be passed in (including time and random values).
Keep input and output in a thin outer layer.
