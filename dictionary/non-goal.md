---
term: "non-goal"
slug: non-goal
aliases: ["non goal"]
fields: ["vibe-coding"]
topics: ["scope", "planning"]
level: beginner
short_definition: "An outcome that a plan explicitly leaves outside the current effort."
example_prompt: "Write the plan for CSV export in docs/export.md with one non-goal: scheduled email delivery is outside this release."
vague_phrases:
  - "write down what we're leaving out"
  - "say which outcome this release won't cover"
ai_mistake: "An AI may add email scheduling because export sounds like the start of a reporting feature."
related: ["out-of-scope", "scope-creep"]
confused_with:
  - slug: out-of-scope
    difference: A non-goal is an explicit exclusion recorded in a design document or plan, while out of scope refers more broadly to any work excluded from a task.
sources:
  - title: "Google, Design Docs at Google"
    url: "https://www.industrialempathy.com/posts/design-docs-at-google/"
    supports: "Describes non-goals as explicit exclusions in a design document."
status: reviewed
updated: 2026-12-15
---

## Explanation
A non-goal makes an excluded outcome visible in a plan. It is like telling a contractor that the kitchen remodel includes lighting and that the dining room is outside the project.

## Why it exists
Related requests often sound like natural extensions of planned work. If exclusions stay implicit, different readers can picture deliverables of very different sizes.

## Where the name comes from
Non- marks exclusion, and goal is an outcome someone wants to reach. The cited source shows the term in design documents and does not document its history.

## When prompting AI
Name the specific excluded outcome and the release or task it applies to. Say where to record ideas for later if they come up during the work.
