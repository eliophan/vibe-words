---
term: "acceptance criteria"
slug: acceptance-criteria
aliases: [acceptance conditions]
fields: [vibe-coding, testing-debugging]
topics: [coding-workflow, requirements]
related: [specification, happy-path, edge-case]
level: beginner
short_definition: "Specific conditions a change must meet to be accepted."
example_prompt: "Before editing the search box, list acceptance criteria for empty input, successful results, and request failure."
vague_phrases: ["tell me how we know it works","say what done looks like"]
ai_mistake: "The AI handles the successful request and misses empty-input or failure behavior."
sources:
  - title: "Atlassian, Acceptance criteria"
    url: "https://www.atlassian.com/work-management/project-management/acceptance-criteria"
    supports: "Acceptance criteria describe predefined, measurable conditions a user story or task must meet to be accepted."
status: reviewed
updated: 2026-12-15
---

## Explanation

Specific conditions a change must meet to be accepted. Think of the checklist you use to inspect a repaired bike before riding it.

## Why it exists

A short goal leaves multiple reasonable interpretations. Observable conditions give the builder and reviewer the same target.

## Where the name comes from

The words mean the conditions for accepting work. The source does not document the history of the term.

## When prompting AI

Name the observable behavior and what to check. Include a failure case when one matters.
