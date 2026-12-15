---
term: "assumption"
slug: assumption
aliases: []
fields: ["vibe-coding"]
topics: ["planning", "prompting"]
level: beginner
short_definition: "Something treated as true so work can proceed even though it has yet to be confirmed."
example_prompt: "List each assumption in the billing migration plan. Verify the currency stored in invoices.currency before choosing a default."
vague_phrases:
  - "say what you're taking for granted"
  - "list what you're guessing is true"
ai_mistake: "An AI may silently assume every invoice uses USD and give the wrong plan for existing accounts."
related: ["clarifying-question", "constraint"]
sources:
  - title: "Wiktionary, Assumption"
    url: "https://en.wiktionary.org/wiki/assumption"
    supports: "Defines an assumption as something taken as true without proof."
status: reviewed
updated: 2026-12-15
---

## Explanation
An assumption fills a gap in what you know. It is like planning a picnic on the belief that the park will be open. You can make a plan now and still check that belief before relying on it.

## Why it exists
Requests rarely include every fact an implementation depends on. If an unstated belief turns out wrong, it can invalidate decisions that looked sound at the time.

## Where the name comes from
Assumption names something taken as true. That plain meaning also applies to software planning. The cited source does not document that specialized use's history.

## When prompting AI
Ask the AI to list any assumption that could change the result, along with a way to check it. Give a stopping point for decisions you need to make yourself.
