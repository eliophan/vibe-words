---
term: "minimal change"
slug: minimal-change
aliases: [smallest change]
fields: [vibe-coding, testing-debugging]
topics: [coding-workflow, scope]
related: [out-of-scope, git-diff]
level: beginner
short_definition: "A change limited to what the requested behavior needs."
example_prompt: "Make the minimal change that preserves saved drafts after refresh. Leave other settings behavior alone and add the regression check."
vague_phrases:
  - "fix only what is needed"
  - "don't refactor unrelated code"
  - "just tweak it"
  - "nudge it a little"
ai_mistake: "The AI replaces nearby code, making the actual fix harder to review."
sources:
  - title: "Google engineering practices, Small CLs"
    url: "https://google.github.io/eng-practices/review/developer/small-cls.html"
    supports: "Focusing a change on one purpose and keeping the review scope small."
status: reviewed
updated: 2026-12-15
---

## Explanation

A change limited to what the requested behavior needs. Think of replacing a broken switch instead of rewiring an entire room.

## Why it exists

Broader edits create more interactions to review and test. A narrow change makes intended behavior and side effects easier to see.

## Where the name comes from

Minimal describes the least change needed for the goal. The source does not document the history of the term.

## When prompting AI

Say what behavior may change and what to preserve. Ask the agent to explain any edits outside the initial scope.
