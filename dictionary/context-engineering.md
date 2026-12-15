---
term: "context engineering"
slug: context-engineering
aliases: ["context management"]
fields: ["ai-agents", "vibe-coding"]
topics: ["llm-basics", "prompting"]
level: advanced
short_definition: "Choosing and maintaining the set of information placed in a model's context window at each step, beyond just writing the prompt."
example_prompt: "Apply context engineering to this agent run: keep only the failing test output, the file src/cart.ts and the last 3 messages. Summarize everything else in 10 lines and drop old tool output."
vague_phrases:
  - "give the AI the right information"
  - "the AI gets confused when there is too much text"
ai_mistake: "An AI keeps old logs, whole files and failed attempts in context, so the useful facts get buried and later steps go wrong."
related: ["context-window", "context-compaction", "prompt-llm", "agent-ai"]
sources:
  - title: "Anthropic, Effective context engineering for AI agents"
    url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
    supports: "Context engineering is curating and maintaining the optimal set of tokens during inference; it is iterative, and happens each time we decide what to pass to the model; prompt engineering is the narrower task of writing instructions."
status: draft
updated: 2026-12-15
---

## Explanation
Context engineering is deciding what the model sees at each step. That includes instructions, files, tool results and message history. It is like packing a desk before a task: only the papers you need, in an order you can use.

## Why it exists
A model can only use what is in its context window, and that space is limited. An agent running in a loop produces more data every turn. Without choosing what stays, the window fills with old or irrelevant text and the model loses track of what matters.

## Where the name comes from
Anthropic describes it as the next step after prompt engineering: prompt engineering is writing instructions, and context engineering curates all the tokens available during a run. The article does not claim to have coined the name.

## When prompting AI
Say what to keep, what to summarize and what to drop. Name the files and results that matter now. For long tasks, ask the AI to write a short state note and restart from it.
