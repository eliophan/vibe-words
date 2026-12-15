---
term: guardrails
slug: guardrails
aliases: [guardrail, AI guardrails, safety rails]
fields: [ai-agents, security]
topics: [safety, llm-reliability]
level: intermediate
short_definition: Rules and checks around an AI system that limit what it may say or do, and block output or actions that break those rules.
example_prompt: "Add guardrails to the agent: block any shell command containing rm -rf, reject answers that include API keys, and require approval before pushing to main."
vague_phrases:
  - stop the AI from doing dangerous things
  - keep the bot on topic
  - put safety limits on the agent
ai_mistake: An AI that only adds "please be careful" to the prompt gives no real protection, because the model can still ignore it.
related: [human-in-the-loop, prompt-injection, system-prompt, agent-ai, tool-calling, hallucination]
english_example: "The guardrails stopped the agent from deleting the production table."
sources:
  - title: "Wikipedia: Guard rail"
    url: "https://en.wikipedia.org/wiki/Guardrail"
    supports: "guard rails as a boundary that prevents or deters access to dangerous areas"
  - title: "NVIDIA NeMo Guardrails: Overview"
    url: "https://docs.nvidia.com/nemo/guardrails/about-nemo-guardrails-library/overview"
    supports: "a library for programmable safety and security controls on LLM and agentic applications, with input and output checks"
status: reviewed
updated: 2026-12-15
---

## Explanation
Guardrails are checks that sit around the model, not inside it.
They look at what goes in, what comes out, and what actions the agent wants to take, and they stop the ones that break the rules.
Think of the barrier on a mountain road: it does not drive the car, it keeps a mistake from becoming a disaster.

## Why it exists
A model follows instructions by probability, not by obeying them as a program would.
So a rule written only in the prompt can be missed, or overridden by tricky input.
When an agent can run commands and call APIs, one wrong step can do real damage.
External checks, whether ordinary code rules or separate safety classifiers, do not depend on the main model obeying its prompt. That is why serious systems put limits outside the model.

## Where the name comes from
A guard rail is a physical barrier along a road or stair that stops people from reaching a dangerous edge, as Wikipedia describes.
The AI term borrows this image: a boundary that prevents going somewhere dangerous without stopping normal movement.
The sources used here do not document who first applied it to AI.

## When prompting AI
List each limit as a testable rule: which commands, which paths, which words.
Ask that the rules are enforced in code, with a log of every block, not only written in the prompt.
