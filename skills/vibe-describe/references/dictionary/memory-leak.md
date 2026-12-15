---
term: "memory leak"
slug: memory-leak
fields: ["testing-debugging", "frontend-ui", "backend-database", "game-design"]
topics: ["memory", "resource-lifecycle", "performance"]
level: intermediate
short_definition: "Failure to release memory after the program no longer needs it."
example_prompt: "Investigate a memory leak in Dialog.tsx after 100 open-close cycles. Compare retained dialog nodes in heap snapshots taken after garbage collection."
vague_phrases:
  - "memory keeps rising after I close the dialog"
  - "find what is holding on to unused objects"
ai_mistake: "An AI may force garbage collection even though an active listener still holds a reference to the old view."
related: ["profiling-performance", "load-testing"]
sources:
  - title: "Chrome DevTools, Fix memory problems"
    url: "https://developer.chrome.com/docs/devtools/memory-problems?hl=en"
    supports: "Describes memory leaks and shows how a reference can keep detached DOM nodes in memory."
status: reviewed
updated: 2026-12-15
---

## Explanation
Imagine a library that keeps reserving a shelf for each book after the book is gone. The reserved space cannot be used for something else. A program can likewise keep memory tied up after its useful work ends.

## Why it exists
In a managed runtime, the collector can reclaim an object only after it is unreachable. A reference from a listener or a long-lived collection can keep the object reachable even when the feature no longer needs it. In manually managed code, missing a release can leave the memory allocated.

## Where the name comes from
The word leak evokes capacity that quietly becomes unavailable over time. In the Chrome DevTools example, detached page elements stay in memory because references still reach them. The naming history is not documented in the source.

## When prompting AI
Name a repeatable operation that should release its memory and give the AI a way to measure what remains. Ask it to identify the reference or missed release before changing cleanup code.
