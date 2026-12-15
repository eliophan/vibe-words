---
term: "postmortem"
slug: postmortem-ops
sense: "software operations"
aliases: ["incident postmortem"]
fields: [deploy-ops, security, backend-database, testing-debugging]
topics: [incident-response, reliability]
level: intermediate
short_definition: "A review after an incident that records what happened, what contributed to it, and what the team will change."
example_prompt: "Draft a postmortem for the checkout outage from the incident timeline and assign an owner to each agreed action."
vague_phrases:
  - "write down what went wrong after the outage"
  - "help us learn from this failure"
ai_mistake: "The AI blames the last person to deploy and omits the missing check that let the bad release proceed."
related: [incident-ops, observability]
confused_with:
  - slug: pre-mortem
    difference: A postmortem reviews a real incident after it happened; a pre-mortem imagines a failure before launch so you can prevent it.
sources:
  - title: "Google SRE on postmortem culture"
    url: "https://sre.google/sre-book/postmortem-culture/"
    supports: "Documenting impact, causes, and follow-up actions after an incident"
  - title: "Wiktionary on post mortem"
    url: "https://en.wiktionary.org/wiki/post_mortem"
    supports: "Literal meaning of post mortem as after death."
updated: 2026-12-16
---

## Explanation
A postmortem reconstructs an incident after the urgent response ends. It is like reviewing a recording of a difficult match to understand the decisions and conditions that shaped the result. The team documents impact, contributing factors, and actions to reduce recurrence.

## Why it exists
Restoring service addresses the immediate harm. If the underlying conditions stay in place, a similar event can recur. A postmortem turns the evidence from one incident into changes people can follow through on.

## Where the name comes from
Post mortem literally means after death. In operations the event being examined is an incident after it has ended.

## When prompting AI
Provide the event timeline and verified impact, and mark gaps in the evidence. Ask the AI for concrete actions tied to contributing factors, with owners and deadlines if those are known.
