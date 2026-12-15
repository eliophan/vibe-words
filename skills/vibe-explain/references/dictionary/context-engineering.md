---
term: "context engineering"
slug: context-engineering
aliases: []
fields: ["ai-agents", "vibe-coding"]
topics: ["llm-basics", "prompting"]
level: advanced
short_definition: "Choosing and maintaining the information in a model's context window at each step."
example_prompt: "Apply context engineering to this agent run: keep the failing test output, src/cart.ts and the last three messages. Keep a 10-line summary of earlier decisions and drop old tool output."
vague_phrases:
  - "give the AI the right information"
  - "the AI gets confused when there is too much text"
ai_mistake: "An AI keeps old logs, whole files and failed attempts in context, so the useful facts get buried and later steps go wrong."
related: ["context-window", "context-compaction", "prompt-llm", "agent-ai"]
sources:
  - title: "Anthropic, Effective context engineering for AI agents"
    url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
    supports: "Context engineering is curating and maintaining the optimal set of tokens during inference; it is iterative, and happens each time we decide what to pass to the model; prompt engineering is the narrower task of writing instructions."
status: reviewed
updated: 2026-12-15
---

## Explanation
Context engineering is deciding what the model sees at each step. That includes instructions, files, tool results and message history. It is like clearing a desk before a task and laying out the papers you need.

## Why it exists
A model can only use what is in its context window, and that space is limited. An agent running in a loop produces more data every turn. Without choosing what stays, the window fills with old or irrelevant text and the model loses track of what matters.

## Where the name comes from
“Context” is the information the model receives, and “engineering” refers to designing how it is selected and maintained. Anthropic uses the term for managing all the information passed to a model. The history of the phrase is not documented in the article.

## When prompting AI
Say what to keep, what to summarize and what to drop. Name the files and results that matter now. For long tasks, ask the AI to write a short state note and restart from it.
