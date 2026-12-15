---
term: "project context"
slug: project-context
aliases: ["project background", "project brief"]
fields: [vibe-coding, ai-agents]
topics: [context-management, project-instructions]
level: beginner
short_definition: "Background facts about a project that an AI needs but cannot see in one file, such as its goal, tech stack, users and constraints."
example_prompt: "Project context: a B2B invoicing app for small shops, Next.js 15 with Postgres, users are non-technical, and all money amounts are stored in cents. Now add a refund button to src/app/invoices/[id]/page.tsx."
vague_phrases:
  - "tell the AI what my project is about"
  - "give the AI the big picture"
ai_mistake: "Without project context, an AI picks a generic solution, such as the wrong framework or storing money as floats, that does not fit your project."
related: [context-ai, rules-file, agents-md, memory-ai, codebase]
sources:
  - title: "Claude Code Docs: How Claude remembers your project"
    url: "https://code.claude.com/docs/en/memory"
    supports: "CLAUDE.md files hold persistent instructions for a project, and the place to write down what you would otherwise re-explain."
status: draft
updated: 2026-12-15
---

## Explanation
Project context is the background of your work: what you are building, for whom, with which tools, and which rules matter. Code shows how something works. It rarely shows why, or who it is for.
Think of briefing a new teammate on their first day.

## Why it exists
An AI sees only the files and messages it is given. Decisions made in meetings, in your head or in old chats are invisible. Without them the AI fills gaps with common defaults, which may be wrong for you.

## Where the name comes from
It combines "project" with "context", the information around the task. The cited page does not document this phrase.

## When prompting AI
Write the goal, users, stack, hard constraints and what is out of scope in a few lines. Save the lasting parts in a rules file so every session loads them.
