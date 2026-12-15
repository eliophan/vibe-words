---
term: "definition of done"
slug: definition-of-done
aliases: ["DoD"]
fields: ["vibe-coding", "testing-debugging"]
topics: ["planning", "verification"]
level: beginner
short_definition: "A shared set of checks that work has to satisfy before the team can call it complete."
example_prompt: "Use our definition of done for the CSV export change. The tests pass, staging exports 10,000 rows, and the release notes name the size limit."
vague_phrases:
  - "say what needs checking before we finish"
  - "spell out when this counts as complete"
  - "what's the quality bar here"
ai_mistake: "An AI may report the task complete after writing the code even though nobody exercised the export in staging."
related: ["acceptance-criteria", "verify-empirically"]
sources:
  - title: "The Scrum Guide"
    url: "https://scrumguides.org/scrum-guide.html"
    supports: "Defines the Definition of Done as the quality measures required for an Increment."
status: reviewed
updated: 2026-12-15
---

## Explanation
A definition of done gives people the same test for whether work is complete. It works like a closing checklist at a cafe. The doors can be locked when the machines are off and the cash is counted.

## Why it exists
People use finished to mean different things when quality checks are assumed. Code can look complete to its author while others still expect testing, accessibility checks, or documentation.

## Where the name comes from
Definition of Done is the name used in the Scrum Guide for the quality measures an Increment must meet. The guide does not document the phrase's first use.

## When prompting AI
Give checks that can be observed or run. Name the evidence the AI should collect and ask it to say which checks are still pending.
