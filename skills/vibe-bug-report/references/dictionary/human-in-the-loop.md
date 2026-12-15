---
term: human in the loop
slug: human-in-the-loop
aliases: [HITL, human-in-the-loop, approval step]
fields: [ai-agents, security]
topics: [safety, agents]
level: beginner
short_definition: A design where a person reviews or approves an automated system's step before it continues, especially for risky actions.
example_prompt: "Add a human-in-the-loop step: before the agent runs any database migration or deletes files, show me the exact command and wait for my approval."
vague_phrases:
  - ask me before you do it
  - I want to approve each step
  - don't let the AI act on its own for risky stuff
ai_mistake: An AI left on full auto may run a destructive command without asking, because nothing told it where a person must decide.
related: [agent-ai, guardrails, orchestration-agents, headless, rageprompt]
english_example: "Deploying needs a human in the loop, so the agent stops and waits for a click."
sources:
  - title: "Wikipedia: Human-in-the-loop"
    url: "https://en.wikipedia.org/wiki/Human-in-the-loop"
    supports: "HITL allows the user to change the outcome of an event or process; use in interactive simulation with human operators"
status: reviewed
updated: 2026-12-15
---

## Explanation
In a human-in-the-loop system, the automation does the routine work, and a person makes the key decisions.
The person sits inside the process, not outside watching.
Think of a pilot with autopilot: the plane flies itself, but the pilot approves the landing.

## Why it exists
Automation is fast but has no sense of what is a big mistake.
An agent that is wrong 2% of the time is fine for reading files and dangerous for deleting them.
You cannot check every step, because that removes the speed gain. You also cannot trust every step.
So the idea is to place a person only at the points where an error is costly or cannot be undone.

## Where the name comes from
The phrase describes where the person stands: inside the loop of the process, not outside it.
Wikipedia says the term is often tied to interactive simulation, where human operators take part in a physical simulation such as a flight or driving simulator, and that being in the loop lets the user change the outcome.
Later it spread to machine learning and agents. The sources used here do not name a coiner.

## When prompting AI
Say which actions need approval, such as deletes, payments and deploys, and which can run freely.
Ask the AI to show the exact action and its effect before it waits.
