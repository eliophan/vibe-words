---
term: "doom loop"
slug: doom-loop
aliases: []
fields: ["ai-agents", "vibe-coding"]
topics: ["agent-workflows", "debugging"]
level: beginner
short_definition: "A cycle where repeated AI attempts leave the same problem unsolved or create more problems that prompt further attempts."
example_prompt: "Break the doom loop on the checkout test. Revert the last trial edit if isolated, capture the first failing assertion, and stop after two attempts for review."
vague_phrases:
  - "stop trying the same fixes again"
  - "stop making more changes when it still fails"
ai_mistake: "An AI may keep changing nearby code after every failure, making it harder to identify the original fault."
related: ["root-cause", "feedback-loop"]
sources:
  - title: "Anthropic, Building effective agents"
    url: "https://www.anthropic.com/research/building-effective-agents"
    supports: "Recommends explicit stopping conditions for agents, such as a maximum number of iterations."
  - title: "Wiktionary, Doom loop"
    url: "https://en.wiktionary.org/wiki/doom_loop"
    supports: "Defines a doom loop as a self-reinforcing harmful cycle."
status: draft
updated: 2026-12-15
---

## Explanation
A doom loop happens when new attempts feed the problem instead of improving it. It is like tugging harder on a knot and making it tighter each time. In an AI coding task, each speculative patch can leave more changed code for the next attempt to interpret.

## Why it exists
An agent can repeat actions when it has permission to keep trying but no reliable sign of progress. Without a stopping point, it can pile guesses on top of earlier guesses and lose a clear baseline.

## Where the name comes from
Doom suggests a harmful outcome, and loop means a repeating cycle. The glossary records the general phrase. The cited sources do not document when people began applying it to AI coding.

## When prompting AI
Name the progress signal, the maximum number of attempts, and the evidence to bring back if the problem persists. Ask the AI to return to the last known state only if the trial edits can be isolated safely.
