---
term: "grill me"
slug: grill-me
aliases: ["grill me on this", "grill me on this plan", "grill me until it's clear"]
fields: [vibe-coding, ai-agents]
topics: [prompt-phrases, prompting, planning]
level: beginner
short_definition: "A prompt phrase telling an AI to question you hard and repeatedly about your plan until every weak spot or gap is exposed."
example_prompt: "Grill me on this checkout redesign plan until every open edge case has an answer. Ask one hard question at a time and do not write code yet."
vague_phrases:
  - "ask me tough questions about my plan"
  - "test my idea by questioning me hard"
  - "interrogate my design before building"
ai_mistake: "An AI reads a rough plan, fills the missing details with silent assumptions, and starts generating code right away."
related: [interview-me, clarifying-question, assumption, socratic-method, plan-mode]
sources:
  - title: "Wiktionary: grill"
    url: "https://en.wiktionary.org/wiki/grill"
    supports: "Colloquial transitive verb sense 'to interrogate; to question aggressively or harshly', and etymology from French gril / Latin craticula ('gridiron', 1655)."
updated: 2026-12-16
---

## Explanation
Saying "grill me" tells an AI to act like a tough reviewer and fire pointed follow-up questions at your idea until you have resolved every gap. It is like sitting across from a sharp coach before a pitch who keeps asking "what happens when that breaks?" until your plan holds water. You get pressure-tested answers before a single line of code is written.

## Why it exists
A rough prompt usually hides dozens of undecided edge cases, data shapes, and failure behaviors. Most models want to be helpful right away, so they guess those answers silently and write code that solves the wrong problem. Asking the AI to grill you reverses that habit and forces hard decisions first.

## Where the name comes from
"Grill" entered English in the 17th century from French *gril* and Latin *crātīcula* ("gridiron") for cooking food over bars above fire. Colloquial English extended the verb to mean questioning someone relentlessly, as if holding them over the heat.

## When prompting AI
Pair "grill me" with what you want checked and a pacing rule: ask one question at a time, focus on edge cases or architecture trade-offs, and do not write code until every open question is settled.
