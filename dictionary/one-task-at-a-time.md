---
term: "one task at a time"
slug: one-task-at-a-time
aliases: []
fields: ["vibe-coding"]
topics: ["coding-workflow", "scope"]
level: beginner
short_definition: "An instruction to finish and verify one distinct piece of work before starting the next."
example_prompt: "Work on one task at a time. Fix the blank search state in SearchBox.tsx, run its tests, and stop before changing pagination."
vague_phrases:
  - "fix just this first"
  - "finish this part before moving on"
ai_mistake: "An AI may mix a bug fix with a refactor, so a failing test is harder to attribute."
related: ["minimal-change", "definition-of-done"]
sources:
  - title: "Google Engineering Practices, Small CLs"
    url: "https://google.github.io/eng-practices/review/developer/small-cls.html"
    supports: "Explains why small, self-contained changes are easier to review and debug."
status: draft
updated: 2026-12-15
---

## Explanation
Working on one task at a time puts a check between distinct changes. It is like adjusting one bicycle brake and testing it before adjusting the other. The work can still involve several steps within the same task.

## Why it exists
When several changes land together, a bad result can come from any of them or from their interaction. This makes review and repair take longer.

## Where the name comes from
The phrase describes the order directly. It asks for one piece of work in progress at any given time. The cited source discusses small changes and does not document the phrase's history.

## When prompting AI
Name the task, its stopping point, and the check that confirms completion. Put later work in a separate list if the AI needs to know the larger plan.
