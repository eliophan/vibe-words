---
term: "session"
slug: session-ai
sense: AI coding tools
aliases: ["chat session", "agent session"]
fields: [vibe-coding, ai-agents]
topics: [coding-workflow, context-management]
level: beginner
short_definition: "A period of work in an AI tool that can group related messages, tool actions and results."
example_prompt: "Summarize this session in 8 bullets: what we changed, which files, which tests passed, and what is left. I will paste it into a new session."
vague_phrases:
  - "this whole conversation with the AI"
  - "where I left off with the AI"
ai_mistake: "An AI may assume it remembers earlier sessions, when each new session starts without the old conversation."
related: [fresh-chat, context-window, memory-ai, checkpoint, context-compaction]
sources:
  - title: "Claude Code Docs: How Claude remembers your project"
    url: "https://code.claude.com/docs/en/memory"
    supports: "Each Claude Code session begins with a fresh context window; CLAUDE.md files and auto memory carry knowledge across sessions."
  - title: "Claude Code Docs: Common workflows"
    url: "https://code.claude.com/docs/en/common-workflows"
    supports: "Sessions can be found later and linked to a pull request."
status: reviewed
updated: 2026-12-15
---

## Explanation
A session is one stretch of work with an AI tool. It starts when you open a new chat or run. Some tools, including Claude Code, let you resume earlier sessions. The tool may use only part of a long history when it assembles the next request.
Think of a meeting with notes you can refer back to when you reconvene.

## Why it exists
The AI needs a place to keep the thread of a task: your goal, what it read, what it tried. A session is that place. The stored history can outgrow what fits in a model request. A new session can start with its own history while still loading project instructions or saved memory.

## Where the name comes from
"Session" is a general computing word for a period of interaction. The cited docs use it for a run of the tool but do not trace the word's origin.

## When prompting AI
When a session gets long or off track, ask for a summary and start a new one. Put facts you need every time in a rules file, not only in chat.
