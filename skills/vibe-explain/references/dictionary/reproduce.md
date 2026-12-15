---
term: reproduce
slug: reproduce
aliases: [repro, reproduction]
fields: [testing-debugging, vibe-coding, backend-database, frontend-ui]
topics: [debugging, bug-fixing]
level: beginner
short_definition: To make a reported bug happen again reliably on demand so you can inspect its cause and confirm a fix.
example_prompt: "Before editing any production code, reproduce the crash from issue #88 with a minimal failing test in tests/parser.test.ts and show the stack trace."
vague_phrases:
  - make the bug happen again locally
  - get the error to show up on my machine
  - write steps to trigger the bug
ai_mistake: Told about a bug, an AI often guesses a fix from reading the code without reproducing the failure first, leading to patches that never actually solve the bug.
related: [regression-test, replay-seed, counterexample, verify-empirically, flaky-test, race-condition]
english_example: "We cannot fix the checkout freeze until we reproduce it consistently on a local machine."
sources:
  - title: "Wikipedia: Minimal reproducible example"
    url: "https://en.wikipedia.org/wiki/Minimal_reproducible_example"
    supports: "a minimal reproducible example (MRE) as code and data that let a bug be demonstrated and reproduced"
status: reviewed
updated: 2026-12-15
---

## Explanation
To reproduce a bug means making it happen again on command using clear steps, inputs, or a small failing test.
Developers often strip away unrelated code until they have a minimal reproduction (an MRE)—the smallest possible case that still triggers the bug.
It is like recreating a strange car rattle with a mechanic in the passenger seat instead of trying to describe the sound from memory.

## Why it exists
If you cannot trigger a bug on demand, you are guessing in the dark about what caused it.
Worse, after you change the code, you have no way to prove the bug is really gone instead of just hiding.
Reproducing the failure first turns a mystery into a concrete test that fails before your fix and passes after it.

## Where the name comes from
"Reproduce" is everyday English meaning to produce or cause something again—joining *re-* ("again") and *produce* ("bring forth").
In software debugging, it became standard shorthand for triggering a bug reliably, often shortened to "repro"; its exact first use in computing is not documented.

## When prompting AI
Tell the AI: "reproduce this bug with a failing test before proposing any fix."
Give it the exact input, environment, error message, or replay seed so it can observe the real failure and later confirm the fix.
