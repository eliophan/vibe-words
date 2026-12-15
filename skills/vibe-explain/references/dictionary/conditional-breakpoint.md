---
term: "conditional breakpoint"
slug: conditional-breakpoint
aliases: ["conditional line-of-code breakpoint"]
fields: ["testing-debugging", "frontend-ui"]
topics: ["debugging-techniques", "devtools"]
level: intermediate
short_definition: "A breakpoint that pauses the program only when an expression you write is true at that line."
example_prompt: "Set a conditional breakpoint in src/report/rows.ts at the line inside the for loop, with the condition `row.total < 0`, and show me the first row that pauses it and the call stack."
vague_phrases:
  - "stop only when the value is wrong"
  - "pause on the 500th loop run"
  - "break when this variable is null"
ai_mistake: "An AI sets a plain breakpoint in a loop of 10,000 items and asks you to resume again and again."
related: ["breakpoint-debugging", "logpoint", "debug", "edge-case"]
confused_with:
  - slug: logpoint
    difference: "A conditional breakpoint pauses only when a condition is true; a logpoint prints and never pauses."
sources:
  - title: "Chrome DevTools: Pause your code with breakpoints"
    url: "https://developer.chrome.com/docs/devtools/javascript/breakpoints"
    supports: "conditional line-of-code breakpoint pauses on an exact line only when a condition is true; useful in loops"
status: reviewed
updated: 2026-12-16
---

## Explanation
You attach a condition to a breakpoint, such as `i === 6` or `user == null`. The debugger pauses only when the condition is true.
It is like a doorbell that only rings for one specific visitor.

## Why it exists
Code in a loop or an event handler runs many times, and the bug appears in only a few runs. A plain breakpoint stops every time, so you lose the one case you need among the others.
A condition lets you say which run you care about.

## Where the name comes from
The breakpoint stops the program only on the condition that you state.
The cited page describes the feature but does not trace the name.

## When prompting AI
Give the line and the exact condition, for example `row.total < 0`, and ask what the values are at the first pause.
If you do not know the condition, ask the AI to find one from the error message first.
