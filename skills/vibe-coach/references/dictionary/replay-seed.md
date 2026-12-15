---
term: replay seed
slug: replay-seed
aliases: [random seed, test seed, PRNG seed]
fields: [testing-debugging, backend-database, vibe-coding]
topics: [generative-testing, test-reliability, debugging]
level: intermediate
short_definition: A starting number passed to a random generator so a randomized test produces the exact same sequence of inputs again.
example_prompt: "Configure our fast-check tests in src/scheduler.test.ts to log the replay seed on failure, and re-run the failing test with seed 184920311 to debug the crash."
vague_phrases:
  - make the random test fail the same way again
  - save the random number so we can repeat the crash
  - replay the exact generated inputs from CI
ai_mistake: When writing randomized tests, an AI often calls `Math.random()` directly instead of a seeded generator, making CI failures impossible to replay locally.
related: [property-based-test, fuzzing, reproduce, flaky-test]
english_example: "CI printed the replay seed 429108, so I reproduced the exact failure on my laptop in two seconds."
sources:
  - title: "Wikipedia: Random seed"
    url: "https://en.wikipedia.org/wiki/Random_seed"
    supports: "definition; a pseudorandom number generator's sequence is completely determined by its seed, so reinitializing with the same seed reproduces the same sequence"
  - title: "Hypothesis Documentation: Reference API"
    url: "https://hypothesis.readthedocs.io/en/latest/reference/api.html"
    supports: "@seed for repeatable generation and @reproduce_failure for replaying one failing case on the same Hypothesis version"
  - title: "fast-check v4 Documentation: Custom Reports"
    url: "https://v4.fast-check.dev/docs/configuration/custom-reports/"
    supports: "a failure report prints the seed and path needed to replay it"
status: reviewed
updated: 2026-12-15
---

## Explanation
A replay seed is a number that initializes a pseudorandom generator so it generates the exact same sequence of "random" test inputs every time.
When a randomized test fails, many tools report how to replay it, often as a seed. Running again with that seed, the same code, and the same library version replays the same inputs.
It is like writing down the deck-shuffle code in a card game so you can deal the exact same hand again to see what went wrong.

## Why it exists
Randomized testing finds bugs you never thought of, but unrepeatable randomness is a nightmare to debug.
If a test fails once in a hundred runs with true randomness, you cannot tell whether your fix actually worked or the bug just happened not to trigger.
A replay seed gives you both benefits at once: broad random exploration in normal runs and exact, deterministic repetition when a failure occurs.

## Where the name comes from
"Seed" comes from the idea of a tiny starting value from which a whole sequence of numbers grows, just as a plant grows from a seed.
"Replay" adds the testing purpose: feeding that starting value back in to play the failing run again; the exact coinage of the two-word phrase is not documented.

## Example
```ts
// Re-run the exact failing fast-check sequence using its printed seed.
test('balance stays non-negative', async () => {
  await fc.assert(fc.property(fc.integer(), checkBalance), { seed: 184920311 });
});
```

## When prompting AI
Ask the AI to use a seeded random generator (never raw `Math.random()`) in randomized tests and always log the replay seed on failure.
When a randomized test fails, paste the seed into your prompt so the AI can reproduce and verify the fix deterministically.
