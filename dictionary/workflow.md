---
term: "workflow"
slug: workflow
aliases: ["work flow"]
fields: ["vibe-coding", "ai-agents"]
topics: ["process", "planning"]
level: beginner
short_definition: "The sequence of steps and handoffs that moves a piece of work from start to finish."
example_prompt: "Map the release workflow from RELEASE.md. For each step, name its input, output, and owner. Flag any handoff the document leaves unclear."
vague_phrases:
  - "map the steps and handoffs"
  - "show how work moves from request to completion"
ai_mistake: "An AI may produce a flat checklist and miss that publishing depends on approval of the release notes."
related: ["standard-operating-procedure", "automate"]
sources:
  - title: "Wikipedia, Workflow"
    url: "https://en.wikipedia.org/wiki/Workflow"
    supports: "Defines workflow as orchestrated, repeatable patterns of activity organized into processes."
status: reviewed
updated: 2026-12-15
---

## Explanation
A restaurant order starts with a server, goes to the kitchen, and comes back as a meal. A workflow shows how a request passes through steps like these. It can include decisions, waits, and repeat work.

## Why it exists
A person may know their own step without knowing what another person needs before starting. That leaves gaps at handoffs, where work can wait or arrive incomplete.

## Where the name comes from
“Work” is the activity being done. “Flow” describes how it moves through a process.

## When prompting AI
Give the start event and the finished result. Ask for owners, dependencies, and what happens when a check fails.
