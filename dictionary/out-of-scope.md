---
term: "out of scope"
slug: out-of-scope
aliases: [out-of-scope]
fields: [vibe-coding]
topics: [coding-workflow, scope]
related: [scope-creep, minimal-change, non-goal]
confused_with:
  - slug: non-goal
    difference: Out of scope describes any work excluded from a task or project, while a non-goal is an explicit exclusion recorded in a design document or plan.
level: beginner
short_definition: "Work excluded from the current task."
example_prompt: "Fix the filter reset. The table layout and API are out of scope. Tell me if either is required to fix the issue."
vague_phrases:
  - "leave the rest alone"
  - "only fix this screen"
  - "keep everything else as is"
ai_mistake: "The AI rewrites the table or changes the API while fixing the reset."
sources:
  - title: "Atlassian, Project scope"
    url: "https://www.atlassian.com/work-management/project-management/project-scope"
    supports: "Documenting what is included and excluded in project scope."
status: reviewed
updated: 2026-12-15
---

## Explanation

Work excluded from the current task. It is like booking one room to be painted and leaving the rest of the house for another day.

## Why it exists

Without explicit exclusions, contributors and AI agents often pull in nearby changes that add risk, delay delivery, and complicate review.

## Where the name comes from

Scope is the extent of the work. Something outside that extent is out of scope. The source does not document the history of the term.

## When prompting AI

Name the excluded files, behaviors, or decisions. Ask for a report if an exclusion blocks the change.
