---
term: "fresh chat"
slug: fresh-chat
aliases: ["new chat", "fresh session"]
fields: [vibe-coding, ai-agents]
topics: [context-management, coding-workflow]
level: beginner
short_definition: "A new AI conversation with its own history that can still use saved memory or project instructions."
example_prompt: "I will open a fresh chat for the checkout bug. Here is the goal, the error text, and src/checkout/pay.ts. Do not assume anything from earlier chats."
vague_phrases:
  - "start over with the AI"
  - "the chat is a mess, reset it"
ai_mistake: "In an old chat, an AI may follow earlier wrong ideas or outdated instructions, and make the same mistake again."
related: [session-ai, context-rot, context-compaction, memory-ai, context-ai]
sources:
  - title: "Claude Code Docs: Best practices"
    url: "https://code.claude.com/docs/en/best-practices"
    supports: "Start a fresh session so the build begins with a clean context; the context window is the main constraint to manage."
  - title: "Claude Code Docs: How Claude remembers your project"
    url: "https://code.claude.com/docs/en/memory"
    supports: "Each session begins with a fresh context window."
status: reviewed
updated: 2026-12-15
---

## Explanation
A fresh chat starts a new conversation instead of resuming the old one. What carries over depends on the tool. For example, Claude Code starts with a fresh context window and can still load project instructions and auto memory. Think of a clean whiteboard with the usual reference sheet still on the wall.

## Why it exists
Long chats collect wrong turns, old errors and outdated plans. These stay in context and can steer the AI badly. They also use up space in the context window. Starting again removes the clutter, at the cost of re-explaining what matters.

## Where the name comes from
"Fresh" means new and unused; "chat" is the conversation. The sources use "fresh session" and "fresh context window" and do not document "fresh chat" as a term.

## When prompting AI
Before leaving a chat, ask for a short summary of the goal, decisions, files and next step. Paste it into the new chat. Keep lasting facts in a rules file.
