---
term: "expected behavior"
slug: expected-behavior
aliases: []
fields: ["testing-debugging", "vibe-coding"]
topics: ["bug-reports", "requirements"]
level: beginner
short_definition: "What a user or system should observe under a specified condition."
example_prompt: "For SearchBox.tsx, the expected behavior is that clearing the input shows the last five searches. Compare that with the blank panel shown now."
vague_phrases:
  - "say what should happen"
  - "describe what the user should see"
  - "it's broken"
  - "it's not working"
ai_mistake: "An AI may treat an empty panel as intentional and fix a different part of the search flow."
related: ["acceptance-criteria", "reproduce"]
sources:
  - title: "Chromium, Reporting bugs"
    url: "https://www.chromium.org/for-testers/bug-reporting-guidelines/"
    supports: "Asks bug reporters to include the expected behavior along with steps to replicate the issue."
status: reviewed
updated: 2026-12-15
---

## Explanation
Expected behavior describes the result you should see in one situation. It is like expecting the kitchen light to turn on when you flip its switch. You can compare that result with what actually happens.

## Why it exists
The same observed result can be correct in one design and a bug in another. Without a target, a report says what happened but leaves the decision about what should change open.

## Where the name comes from
Expected describes the intended result, and behavior describes what the system does. The cited source uses the expression in bug reports and does not document its history.

## When prompting AI
Give the starting state, the action, and the observable result. For a bug report, include what you got under those same conditions.
