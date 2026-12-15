---
term: "over-engineering"
slug: over-engineering
aliases: ["overengineering"]
fields: ["vibe-coding", "dev-slang"]
topics: ["code-quality", "design"]
level: beginner
short_definition: "Designing a solution with more complexity than its current requirements justify."
example_prompt: "Review parseCurrency.ts for over-engineering. Keep support for USD and EUR, and remove abstractions that only serve unused currencies."
vague_phrases:
  - "this is more complicated than it needs to be"
  - "simplify this without losing the required behavior"
ai_mistake: "An AI may introduce a plug-in system for a utility that only needs two supported currencies."
related: ["yagni", "kiss", "abstraction"]
sources:
  - title: "Wikipedia, Overengineering"
    url: "https://en.wikipedia.org/wiki/Overengineering"
    supports: "Describes solutions made more complex than necessary for their purpose."
status: reviewed
updated: 2026-12-15
---

## Explanation
Over-engineering adds more design than the problem needs. It is like buying an industrial lift to put a few books on a shelf. The added parts can cost time to maintain and make ordinary changes harder.

## Why it exists
Future needs are uncertain, so a team can spend real effort on flexibility that never gets used. That effort can make the current solution harder to understand even before any future use appears.

## Where the name comes from
Over- means beyond what is needed, and engineering refers to designing the solution. The cited source describes the practice and does not document the word's history.

## When prompting AI
Give the actual requirements and the cases that must keep working. Name the added layers that appear unnecessary and ask the AI to verify callers before removing them.
