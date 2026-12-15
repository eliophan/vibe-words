---
term: "clarifying question"
slug: clarifying-question
aliases: []
fields: ["vibe-coding"]
topics: ["prompting", "requirements"]
level: beginner
short_definition: "A question that resolves uncertainty about what someone wants or what a request refers to."
example_prompt: "Before editing Billing.tsx, ask one clarifying question if 'hide inactive accounts' could mean either archived accounts or accounts with no recent logins."
vague_phrases:
  - "ask me what I mean if it's unclear"
  - "check with me before guessing"
ai_mistake: "An AI may hide accounts based on login dates even though the request referred to archived accounts."
related: ["assumption", "requirement"]
sources:
  - title: "OpenAI, Model Spec"
    url: "https://model-spec.openai.com/2025-12-18.html"
    supports: "Discusses when to ask the user to clarify an ambiguous request."
status: reviewed
updated: 2026-12-15
---

## Explanation
A clarifying question asks for a detail that changes the next decision. It is like asking which station a friend means before buying a ticket. One focused question can resolve several possible readings of a short instruction.

## Why it exists
People often omit facts they think are shared. If two plausible interpretations lead to different edits, choosing one silently can create work the user never wanted.

## Where the name comes from
Clarifying means making something clearer, and question names how you ask for the missing detail. The cited source uses the phrase and does not document its history.

## When prompting AI
Name the kind of uncertainty that matters. Include the two plausible options and ask about the choice before any dependent edits.
