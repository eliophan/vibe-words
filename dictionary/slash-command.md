---
term: "slash command"
slug: slash-command
aliases: ["/ command"]
fields: [vibe-coding, ai-agents]
topics: [coding-tools]
level: beginner
short_definition: "A command you start by typing / in an AI tool's chat box to run a ready-made action, such as switching model or clearing context."
example_prompt: "List the slash commands available in this tool, and tell me which one clears the current conversation and which one changes the model."
vague_phrases:
  - "the shortcut that starts with a slash"
  - "the quick command in the chat box"
ai_mistake: "An AI may invent slash commands that your tool does not have, because commands differ between tools."
related: [skill-ai, session-ai, model-picker]
sources:
  - title: "Claude Code Docs: Commands"
    url: "https://code.claude.com/docs/en/commands"
    supports: "Commands control Claude Code from inside a session, for example to switch models, manage permissions and clear context; typing / shows the available commands."
status: draft
updated: 2026-12-15
---

## Explanation
A slash command is a shortcut typed in the chat box. The slash tells the tool "this is a command, not a message to the AI". The tool then runs a fixed action, such as clearing the conversation or opening a settings menu.
Think of a keyboard shortcut that you write out as text.

## Why it exists
Some actions are about the tool, not the task: change the model, clear the history, set permissions. Asking the AI in plain words is slow and unreliable. A reserved prefix lets the tool tell your commands apart from your normal messages and run them exactly.

## Where the name comes from
The name comes from the slash character "/" that starts every such command. The sources do not say where the convention began.

## When prompting AI
Type the command yourself, since the AI cannot be sure what your tool offers. If you want a saved workflow to be callable this way, ask for it as a skill, and name it.
