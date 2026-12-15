---
term: "pre-mortem"
slug: pre-mortem
aliases: ["premortem", "pre-mortem this"]
fields: [vibe-coding, deploy-ops]
topics: [planning, risk-management]
level: beginner
short_definition: "A planning exercise where you imagine a project has already failed and work backward to find what likely caused it."
example_prompt: "Run a pre-mortem on our billing rewrite: assume the launch failed one month from now, and list the five most likely causes with one prevention step each."
vague_phrases:
  - "imagine this launch failed and tell me why"
  - "think through how this project could go wrong before we start"
  - "work backward from a future failure"
ai_mistake: "When asked what might go wrong, an AI lists generic risks instead of tracing specific failure scenarios for your rollout."
related: [threat-modeling, devils-advocate, blast-radius-ops]
confused_with:
  - slug: postmortem-ops
    difference: "A pre-mortem imagines a failure before launch so you can prevent it; a postmortem reviews a real incident after it happened."
sources:
  - title: "Wikipedia: Pre-mortem"
    url: "https://en.wikipedia.org/wiki/Pre-mortem"
    supports: "Managerial strategy of imagining project failure and working backward to counter groupthink, overconfidence, and planning fallacy; expands on prospective hindsight (Mitchell, Russo, and Pennington 1989) and the 2007 Harvard Business Review description."
  - title: "Wiktionary: premortem"
    url: "https://en.wiktionary.org/wiki/premortem"
    supports: "Etymology from pre- ('before') and Latin mortem ('death'), modeled on post mortem."
updated: 2026-12-16
---

## Explanation
In a pre-mortem, you pretend a launch or migration has already gone badly, then ask "what caused this failure?" before you even ship. It is like walking through an empty stage the day before opening night and imagining the power went out mid-show so you pack backup cables today. Treating failure as a fact makes it much easier to name concrete causes.

## Why it exists
Simply asking "could anything go wrong?" invites optimism, groupthink, and vague answers, because nobody wants to look negative about a plan that is moving ahead. Research on prospective hindsight showed that framing an outcome as certain produces longer, more concrete explanations. A pre-mortem turns caution into constructive preparation.

## Where the name comes from
The prefix *pre-* ("before") joins Latin *mortem* ("death"), modeled after *post mortem* (examining a failure after it happened). The planning method builds on 1989 research into prospective hindsight by Mitchell, Russo, and Pennington and was described in a 2007 *Harvard Business Review* article.

## When prompting AI
Describe the feature, migration, or launch and tell the AI to assume it failed in production one month from now. Ask for the specific chain of events that caused each failure mode and one change you can make today to prevent or catch it early.
