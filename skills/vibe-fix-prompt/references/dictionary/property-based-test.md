---
term: property-based test
slug: property-based-test
aliases: [property-based testing, PBT]
fields: [testing-debugging, backend-database, vibe-coding]
topics: [generative-testing, correctness]
level: intermediate
short_definition: A test that states a general rule and lets a framework generate many inputs to try to break it.
example_prompt: "Write a property-based test with fast-check in src/codec.test.ts verifying that decode(encode(x)) deep-equals x for 500 random valid payloads, and print the replay seed on failure."
vague_phrases:
  - test this function with hundreds of random inputs
  - check that this rule holds for all inputs
  - generate test cases automatically to find edge cases
ai_mistake: Asked to test a parser or serializer, an AI usually writes only three hand-picked happy-path examples and misses strange combinations like empty strings, Unicode, or negative zero.
related: [invariant, counterexample, replay-seed, edge-case]
confused_with:
  - slug: fuzzing
    difference: A property-based test checks explicit rules (invariants) on structured generated inputs and shrinks failures, while fuzzing focuses on throwing malformed or random bytes to trigger crashes or security bugs.
english_example: "The property-based test found a Unicode string where encode followed by decode lost a character."
sources:
  - title: "Wikipedia: QuickCheck"
    url: "https://en.wikipedia.org/wiki/QuickCheck"
    supports: "definition of property testing; QuickCheck created by Koen Claessen and John Hughes in 1999 in Haskell"
  - title: "fast-check v4 Documentation: Runners"
    url: "https://v4.fast-check.dev/docs/core-blocks/runners/"
    supports: "running properties with assert in JavaScript and TypeScript; throws on failure"
status: reviewed
updated: 2026-12-15
---

## Explanation
Instead of writing one input and one expected output by hand, a property-based test states a general rule (a property) that must always hold—like "sorting a list twice gives the same list as sorting it once."
The test framework then generates hundreds of random inputs to try to break that rule, and when it finds a failure, it automatically shrinks the input to the smallest failing case.
It is like hiring a stress tester to bend a chair in a hundred different ways instead of sitting on it once yourself.

## Why it exists
Humans are biased when writing example tests: we test the inputs we already had in mind while writing the code, so we miss weird combinations.
Generating inputs from a specification explores corners you would never think to type by hand, uncovering subtle bugs in parsers, math, state machines, and serializers.

## Where the name comes from
"Property" refers to a mathematical or logical rule that holds for all valid inputs, rather than a single example.
The Haskell library QuickCheck, by Koen Claessen and John Hughes, began in 1999 and has been re-implemented in many languages.

## Example
```ts
// Property: reversing an array twice always returns the original array.
test('reverse is its own inverse', async () => {
  await fc.assert(
    fc.property(fc.array(fc.integer()), (xs) => {
      expect([...xs].reverse().reverse()).toEqual(xs);
    }),
  );
});
```

## When prompting AI
Say "property-based test", name the library (such as `fast-check` in TypeScript or `Hypothesis` in Python), and state the exact invariant to check—for example, round-trip encoding, idempotence, or sorted order.
Ask for the number of runs (such as 200 or 500) and tell the AI to save any failing counterexample as a regression test.
