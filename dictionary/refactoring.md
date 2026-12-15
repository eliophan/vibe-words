---
term: refactoring
slug: refactoring
aliases: [refactor, code refactoring]
fields: [vibe-coding, testing-debugging, backend-database]
topics: [code-quality, maintainability]
level: beginner
short_definition: Changing the internal structure of code to make it easier to understand and change, without changing what it does.
example_prompt: "Refactor processOrder() in order.ts: extract the tax logic into calculateTax(), rename the variables x and y, and do not change behavior. All 42 existing tests must still pass."
vague_phrases:
  - clean up this code
  - make it better
  - rewrite it but keep it working
  - "make it more maintainable"
  - "restructure this code"
ai_mistake: Asked to "refactor", an AI often changes behavior as well (fixing "bugs", renaming public APIs, adding features), so you cannot tell whether the change is safe.
related: [technical-debt, dry, coupling, cohesion]
english_example: "I'm only refactoring in this PR: no behavior changes, same tests."
sources:
  - title: "Refactoring.com: Refactoring (Martin Fowler)"
    url: "https://refactoring.com/"
    supports: "definition: restructuring existing code, altering internal structure without changing external behavior, through small behavior-preserving steps"
  - title: "Wikipedia: Code refactoring"
    url: "https://en.wikipedia.org/wiki/Code_refactoring"
    supports: "definition, \"changing the factoring\" wording, and a documented use by Opdyke and Johnson in September 1990"
status: reviewed
updated: 2026-12-15
---

## Explanation
Refactoring is tidying a room without throwing out or adding any furniture: the same things are there, but you can find them.
The program does the same thing before and after. Only the shape of the code is better.

## Why it exists
Code is written when you know the least about the problem. Later you learn more, and the first structure no longer fits. If you leave it, each change is slower and riskier.
The root problem is that structure decays as requirements change. Refactoring pays that cost in small, safe steps. Tests help check that the behavior they cover stays the same.

## Where the name comes from
William Opdyke and Ralph Johnson used "refactoring" in a September 1990 article. The cited history describes the word as changing the factoring of code, or how its parts are arranged.

## When prompting AI
Say "no behavior change" and name the tests that must pass.
Ask for small steps, one kind of change per commit, so you can review each one.
