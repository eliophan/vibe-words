---
term: "exploratory testing"
slug: exploratory-testing
aliases: ["unscripted testing"]
fields: ["testing-debugging", "dev-slang"]
topics: ["manual-testing", "test-design"]
level: beginner
short_definition: "Testing where you learn about the software, design checks and run them at the same time, without a fixed script."
example_prompt: "Do exploratory testing on the signup form at localhost:3000/signup for 20 minutes: try empty, very long, unicode and repeated submissions. Report each odd result with the exact input and what you saw."
vague_phrases:
  - "just click around and try to break it"
  - "poke at it and see what happens"
  - "test it like a user would, without a script"
ai_mistake: "An AI only runs the checks it wrote beforehand and reports success, and never tries odd inputs that a person would try."
related: ["edge-case", "happy-path", "end-to-end-test", "smoke-test", "fuzzing"]
sources:
  - title: "Wikipedia: Exploratory testing"
    url: "https://en.wikipedia.org/wiki/Exploratory_testing"
    supports: "simultaneous learning, test design and test execution; term coined by Cem Kaner in 1984"
status: reviewed
updated: 2026-12-16
---

## Explanation
You use the software and decide what to try next based on what you just saw. Learning, designing a test and running it happen together.
It is like exploring a new city with no itinerary: each turn depends on the last one.

## Why it exists
Scripted tests only find the problems someone thought of in advance. Many real bugs sit in cases no one listed.
A person or agent who adapts to what it sees can find those, and the findings can later become automated tests.

## Where the name comes from
The testing is exploratory because it explores the product instead of following a script.
The cited page says Cem Kaner coined the term in 1984.

## When prompting AI
Give the AI a goal, a time limit and areas to cover, and ask for a log of each step with exact inputs and results.
Ask it to turn each real bug into a failing test afterwards.
