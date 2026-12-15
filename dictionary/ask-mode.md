---
term: "ask mode"
slug: ask-mode
aliases: ["chat mode", "Ask"]
fields: [vibe-coding, ai-agents]
topics: [coding-tools, permissions]
level: beginner
short_definition: "An AI coding tool mode for asking questions and getting explanations or suggested code, where you decide what gets changed."
example_prompt: "Use ask mode only. Read src/billing/invoice.ts and explain why the total is off by one cent. Do not edit files. Show the fix as a snippet for me to review."
vague_phrases:
  - "just explain it, don't change anything"
  - "chat with the code"
  - "question only, no edits"
ai_mistake: "If the AI is not told to only answer, it may start rewriting files when you only wanted an explanation."
related: [agent-mode, plan-mode, tool-approval]
confused_with:
  - slug: agent-mode
    difference: "Ask mode answers and suggests, while agent mode carries out the task itself by reading files, editing code and running commands."
sources:
  - title: "GitHub Docs: Asking GitHub Copilot questions in your IDE"
    url: "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/chat-in-ide"
    supports: "Lists an Ask mode for answers to coding questions and code suggestions, next to Agent and Plan modes."
status: draft
updated: 2026-12-15
---

## Explanation
Ask mode is the "talk to me" setting of an AI coding tool. You ask a question about your code or about programming, and the AI answers and may suggest code. You choose what to copy or apply.
Think of asking a senior colleague a question at their desk, versus handing them your keyboard.
Some tools call this mode "chat" or "ask". Names vary, so check what your tool actually does in that mode.

## Why it exists
Sometimes you want to understand something before changing it. An AI that edits files right away can change code you did not mean to touch, and you must then undo it.
A mode built for questions keeps the risk low. It lets you learn about the code first and decide on a change later.

## Where the name comes from
The name is plain: you ask, and the AI answers. The GitHub docs list "Ask" as one of several modes. They do not say who chose the name or when.

## Example
"In ask mode: why does `useCart` re-render on every keystroke? Point to the lines. Suggest a fix, but do not edit files."

## When prompting AI
State the mode and the limit, for example "answer only, no file edits". Name the files to read. Ask for the answer in a form you can check, such as line numbers or a short snippet. Switch to agent mode when you are ready for the AI to make the change.
