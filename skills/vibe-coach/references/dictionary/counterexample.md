---
term: counterexample
slug: counterexample
aliases: [failing example]
fields: [testing-debugging, vibe-coding]
topics: [correctness, generative-testing, debugging]
level: intermediate
short_definition: A single concrete input or case that proves a claim, rule, or assumption is false.
example_prompt: "Check whether normalizePath in src/path.ts always removes parent traversal. Either prove it or hand me a counterexample input that breaks it."
vague_phrases:
  - give me one case where this breaks
  - show an input that proves my assumption wrong
  - find an example where the function fails
ai_mistake: Asked "is this function safe?", an AI often agrees politely and summarizes the happy path instead of actively searching for a concrete counterexample that breaks it.
related: [invariant, property-based-test, fuzzing, edge-case, reproduce]
english_example: "The empty string was a counterexample to our assumption that every username starts with a letter."
sources:
  - title: "Wikipedia: Counterexample"
    url: "https://en.wikipedia.org/wiki/Counterexample"
    supports: "definition in logic and mathematics as a specific example that contradicts a claim, hypothesis, or generalization"
status: reviewed
updated: 2026-12-15
---

## Explanation
A counterexample is one specific case that disproves a general claim.
If someone claims "this function never returns NaN," passing `0 / 0` and getting `NaN` is a counterexample—one case is enough to prove the claim false.
It is like spotting a single black swan to disprove the statement "all swans are white."

## Why it exists
Arguments about whether code is "probably right" go in circles because you can always find more examples where it works.
A single failing input ends the debate immediately and gives you something concrete to debug and turn into a regression test.
Property-based testing tools search for counterexamples and shrink them to a smaller failing input. Fuzzers also search for inputs that break a program.

## Where the name comes from
The word joins *counter-* ("against") and *example*—literally an example that stands against a claim.
It comes from logic and mathematics, where a single counterexample rigorously disproves a universal statement; its exact first use in software testing is not documented.

## When prompting AI
Instead of asking "does this code have any bugs?", say "prove this invariant holds or give me a concrete counterexample input."
Asking for a counterexample pushes the AI to construct an actual failing value you can run and verify, rather than giving vague reassurance.
