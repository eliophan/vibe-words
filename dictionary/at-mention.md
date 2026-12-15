---
term: "@-mention"
slug: at-mention
aliases: ["@ mention", "at-mention"]
fields: [vibe-coding, ai-agents]
topics: [context-management, coding-tools]
level: beginner
short_definition: "Typing @ in a prompt to attach a named file, folder or other item to your message as context."
example_prompt: "Use an @-mention: explain how @src/utils/auth.js uses @src/utils/token.js. Use only those two files."
vague_phrases:
  - "show the AI this file"
  - "point the AI at the right folder"
ai_mistake: "Without an attached file, an AI may guess which file you mean, or answer from a similar file it knows from training."
related: [context-ai, attachment-ai, codebase, indexing]
sources:
  - title: "Claude Code Docs: Common workflows"
    url: "https://code.claude.com/docs/en/common-workflows"
    supports: "Use @ to include files or directories without waiting for Claude to read them, as in 'Explain the logic in @src/utils/auth.js'."
  - title: "Visual Studio Code Docs: Chat context"
    url: "https://code.visualstudio.com/docs/chat/copilot-chat-context"
    supports: "You can add context explicitly by typing a special character in the chat input, and add specific files, folders or editor selections."
status: reviewed
updated: 2026-12-15
---

## Explanation
An @-mention is a way to point at something by name inside your prompt. In Claude Code, type @ and a path to include a file or folder as context.
Think of tagging a person in a message so they see it.
VS Code uses # to mention files or folders in a prompt.

## Why it exists
The AI can search your project, but search can miss, and it takes steps. If you already know which file matters, naming it is faster and more exact. The Claude Code docs say to include files this way without waiting for Claude to read them.

## Where the name comes from
The name combines the at sign (@) with “mention”, meaning to refer to something by name. The cited docs do not trace the phrase.

## When prompting AI
Mention only what is relevant. Too many files fill the context window and can hide the important part. State what to do with each file, such as read-only or edit.
