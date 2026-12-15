---
term: "long context"
slug: long-context
aliases: ["large context window", "long-context model"]
fields: [ai-agents, vibe-coding]
topics: [llm-basics, context-management]
level: intermediate
short_definition: "A model's ability to take a very large amount of text in a single request, within a large context window."
example_prompt: "Use the long context to read all of docs/api/ at once, then list every endpoint that lacks a rate limit. Cite the file for each. If something is unclear, say so, do not guess."
vague_phrases:
  - "can the AI read my whole project at once"
  - "paste the entire document"
ai_mistake: "An AI may be given a huge input and then miss a detail in the middle, since more room does not mean equal attention to every part."
related: [context-window, context-rot, context-compaction, token-llm]
sources:
  - title: "Claude Docs: Context windows"
    url: "https://platform.claude.com/docs/en/build-with-claude/context-windows"
    supports: "A larger context window lets the model handle more complex and lengthy prompts; as token count grows, accuracy and recall degrade."
status: draft
updated: 2026-12-15
---

## Explanation
Long context means the model can accept a lot of text at once: whole manuals, many files or a long chat. The limit is the size of its context window.
Think of a bigger desk. You can lay out more papers, but you still read them one at a time.

## Why it exists
Many tasks need many facts together, such as a change that touches many files. A small window forces you to split the work and lose links between parts. A larger window lets the model see them together.
It has costs. The Claude docs say accuracy and recall degrade as tokens grow, so more input is not always better.

## Where the name comes from
It names the property directly: the context is long. The cited page uses "context window" and does not document "long context" as a coined term.

## When prompting AI
Put only what is relevant in, and ask for citations so you can check. Place the question clearly and, for key facts, repeat them. Compare with a smaller input if answers look off.
