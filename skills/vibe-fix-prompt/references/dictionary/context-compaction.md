---
term: "context compaction"
slug: context-compaction
aliases: [compaction]
fields: [vibe-coding, ai-agents]
topics: [coding-workflow, context-management]
related: [context-window, token-llm, agents-md]
level: beginner
short_definition: "Reducing a conversation to a shorter summary so an AI can keep working within its context limit."
example_prompt: "Before context compaction, record accepted decisions, current errors, and the exact command to rerun in notes.md."
vague_phrases: ["summarize the long session before continuing","save the important bits before context fills"]
ai_mistake: "The next turn forgets a constraint or repeats an investigation when details fall out of context."
sources:
  - title: "Claude Code workflow internals"
    url: "https://code.claude.com/docs/en/how-claude-code-works"
    supports: "Compaction summarizes prior conversation so work can continue as the context window fills."
status: reviewed
updated: 2026-12-15
---

## Explanation

Reducing a conversation to a shorter summary so an AI can keep working within its context limit. Think of replacing a long meeting transcript with minutes that retain decisions and action items.

## Why it exists

A model has limited context, and long conversations can exceed that limit. Summaries keep selected details available.

## Where the name comes from

Compaction means making something occupy less space. The source does not document the history of the term.

## When prompting AI

Record decisions and exact evidence first. After compaction, ask the agent to reread that record before editing.
