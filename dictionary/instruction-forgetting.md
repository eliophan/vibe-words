---
term: instruction forgetting
slug: instruction-forgetting
aliases: [lost in the middle, context rot]
fields: [ai-agents, vibe-coding]
topics: [llm-basics, llm-reliability]
level: beginner
short_definition: An AI failing to follow rules or constraints given earlier once a conversation or context grows long.
example_prompt: "Before writing src/api/users.ts, re-read our TypeScript and error-handling rules from AGENTS.md so we avoid instruction forgetting in this long thread."
vague_phrases:
  - the AI forgot the rules I gave it earlier
  - it stopped following my formatting instructions halfway through
  - it ignores what I said at the start of the chat
ai_mistake: After twenty messages of debugging, an AI may silently revert to libraries, coding styles, or file paths you explicitly banned at the start of the session.
related: [context-window, context-compaction, drift, agents-md]
english_example: "Instruction forgetting kicked in after we pasted three huge logs, and the model started using CommonJS again."
sources:
  - title: "arXiv: Lost in the Middle: How Language Models Use Long Contexts (Liu et al., 2023)"
    url: "https://arxiv.org/abs/2307.03172"
    supports: "shows language model performance degrades when relevant information sits in the middle of long contexts"
  - title: "Claude Docs: Context windows"
    url: "https://platform.claude.com/docs/en/build-with-claude/context-windows"
    supports: "documents how recall and accuracy drop as the context window fills, referred to as context rot"
status: draft
updated: 2026-12-15
---

## Explanation
Instruction forgetting is when an AI follows your rules for the first few turns, then stops obeying them once the chat fills up with code, logs, and follow-ups. Think of a waiter who remembers "no peanuts" when you order, then forgets after ten tables call out extra requests. The rule is still in the chat history, but the model no longer acts on it.

## Why it exists
Language models have finite context windows, and even before hitting the hard limit, attention is spread across all the text in the thread. Research such as *Lost in the Middle* shows that recall drops when key details are buried inside long inputs, and older messages can also be dropped or compressed during compaction.

## Where the name comes from
"Instruction forgetting" is a plain descriptive phrase for losing track of earlier instructions. Related terms from research and vendor docs include "lost in the middle" (Liu et al., 2023) and "context rot" (Anthropic's Claude documentation).

## When prompting AI
Put durable rules in a project instruction file like `AGENTS.md` or restate critical constraints right before a big edit. When a thread gets long and noisy, start a fresh session with a compact summary instead of fighting instruction forgetting.
