---
term: "memory"
slug: memory-ai
sense: AI tools
aliases: ["agent memory"]
fields: [vibe-coding, ai-agents]
topics: [context-management, project-instructions]
level: intermediate
short_definition: "Information an AI tool saves and loads again in later sessions, so it does not start from nothing each time."
example_prompt: "In Claude Code with auto memory enabled, save that this repo uses pnpm and keeps tests under tests/. Show me the note you saved."
vague_phrases:
  - "make the AI remember this next time"
  - "stop forgetting what I told you"
ai_mistake: "An AI may claim it will remember something, when it saved nothing and the next session starts blank."
related: [rules-file, session-ai, context-ai, agents-md, context-window]
sources:
  - title: "Claude Code Docs: How Claude remembers your project"
    url: "https://code.claude.com/docs/en/memory"
    supports: "Each session begins with a fresh context window; CLAUDE.md files and auto memory carry knowledge across sessions, and auto memory lets Claude learn from your corrections."
status: reviewed
updated: 2026-12-15
---

## Explanation
Memory is saved information that an AI tool brings back into later sessions. Claude Code distinguishes project instructions you write from auto memory, which can save notes based on corrections and preferences. Other tools may store and retrieve memory differently.
Think of a notebook the assistant reads each morning.

## Why it exists
A new conversation has its own history. Without a way to carry forward useful facts, you may need to repeat them. A tool with memory can supply saved notes when they are relevant.

## Where the name comes from
The word borrows the human idea of remembering. In AI tools it names stored notes, not a brain-like process. The cited page does not trace the term.

## When prompting AI
Check what was saved, since saved notes can be wrong or old. Put critical rules in a rules file you can read and edit. In Claude Code, use /memory to inspect saved notes and loaded instruction files.
