---
term: "memory"
slug: memory-ai
sense: AI tools
aliases: ["auto memory", "agent memory"]
fields: [vibe-coding, ai-agents]
topics: [context-management, project-instructions]
level: intermediate
short_definition: "Information an AI tool saves and loads again in later sessions, so it does not start from nothing each time."
example_prompt: "Save to memory: this repo uses pnpm, not npm, and tests live in tests/. Then confirm which memory files you loaded at the start of this session."
vague_phrases:
  - "make the AI remember this next time"
  - "stop forgetting what I told you"
ai_mistake: "An AI may claim it will remember something, when it saved nothing and the next session starts blank."
related: [rules-file, session-ai, context-ai, agents-md, context-window]
sources:
  - title: "Claude Code Docs: How Claude remembers your project"
    url: "https://code.claude.com/docs/en/memory"
    supports: "Each session begins with a fresh context window; CLAUDE.md files and auto memory carry knowledge across sessions, and auto memory lets Claude learn from your corrections."
status: draft
updated: 2026-12-15
---

## Explanation
Memory is saved information that an AI tool brings back into later sessions. Some of it you write, such as a rules file. Some of it the tool writes for itself, such as notes from your corrections.
Think of a notebook the assistant reads each morning.

## Why it exists
A language model does not keep anything between sessions by itself. Each session starts with an empty context. Without saved notes, you must explain the same facts again and again. Memory stores them in files that are loaded when a new session starts.

## Where the name comes from
The word borrows the human idea of remembering. In AI tools it names stored notes, not a brain-like process. The cited page does not trace the term.

## When prompting AI
Check what was saved, since saved notes can be wrong or old. Put critical rules in a rules file you can read and edit. Ask the AI to show which memories it loaded.
