---
term: "context rot"
slug: context-rot
aliases: ["context degradation"]
fields: [ai-agents, vibe-coding]
topics: [context-management, llm-basics]
level: intermediate
short_definition: "A drop in a model's ability to recall or use relevant information as its context grows."
example_prompt: "Context rot is hurting this chat: it is over 150 messages and you are repeating mistakes. Summarize the current goal, decisions and open bugs in 10 lines so I can start a fresh chat."
vague_phrases:
  - "the AI gets worse the longer we talk"
  - "it forgets things from earlier in the chat"
ai_mistake: "In a very long session an AI may contradict earlier decisions or lose a detail buried in the middle, while still sounding sure."
related: [context-window, context-compaction, fresh-chat, long-context, session-ai]
sources:
  - title: "Claude Docs: Context windows"
    url: "https://platform.claude.com/docs/en/build-with-claude/context-windows"
    supports: "As token count grows, accuracy and recall degrade, a phenomenon known as context rot."
  - title: "Anthropic: Effective context engineering for AI agents"
    url: "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"
    supports: "LLMs lose focus at a certain point and have a finite attention budget that each new token uses up."
status: reviewed
updated: 2026-12-15
---

## Explanation
As input grows, a model can miss or mix up facts it handled well in a shorter prompt. This can happen even when everything fits in the context window.
Think of a desk piled so high that you cannot find the paper you need.

## Why it exists
Anthropic describes model attention as a limited budget. A long session can bury key facts among old output and abandoned plans. Models vary in how well they handle that extra text.

## Where the name comes from
"Rot" borrows the image of something decaying over time. Anthropic's context-window docs use the phrase "context rot" for this effect. The sources do not say who coined it.

## When prompting AI
Keep context small and relevant. Start a fresh chat for a new task, or compact the session with a summary.
