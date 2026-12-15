---
term: "AI editor"
slug: ai-editor
aliases: ["AI code editor", "AI-powered editor"]
fields: [vibe-coding, ai-agents]
topics: [coding-tools, ai-assistance]
level: beginner
short_definition: "A code editor with built-in AI features that can help you write, understand or change code."
example_prompt: "I am working in an AI editor with the repo open. Read src/cart/total.ts and its test, then fix the rounding bug and run the test file before you stop."
vague_phrases:
  - "the coding app where the AI is inside"
  - "an editor that writes code for me"
ai_mistake: "Without knowing it runs inside an editor, an AI may paste a whole new file into the chat instead of editing the open files in place."
related: [ide, agent-mode, autocomplete, inline-edit]
sources:
  - title: "Visual Studio Code Docs: AI in VS Code"
    url: "https://code.visualstudio.com/docs/agents/overview"
    supports: "An editor can offer suggestions as you type, an agent beside your code, tests and debugger, and concurrent agent tasks."
  - title: "Wikipedia: Integrated development environment"
    url: "https://en.wikipedia.org/wiki/Integrated_development_environment"
    supports: "An IDE is software used to develop software; an AI editor adds AI help to this kind of tool."
status: reviewed
updated: 2026-12-15
---

## Explanation
An AI editor is a code editor where AI is part of the tool, not a separate website. For example, VS Code offers inline suggestions, chat and agents that can edit code. What the AI can see depends on the editor, the mode and the context you provide.
Think of a word processor with a helpful colleague sitting inside it, instead of a colleague you email documents to.
Different editors offer different mixes of these features. The idea is the same: the AI works where your code already is.

## Why it exists
Copying code between a chat window and an editor loses context. A separate chat may lack the files, errors and tests that explain the problem. You also do the pasting by hand, which is slow and easy to get wrong.
Editor integration can let the AI find relevant files or apply changes in place, saving you some copying.

## Where the name comes from
The name is plain: an editor, plus AI. The sources do not document who first used "AI editor" as a product category.

## When prompting AI
Say which files are open or which folder to work in, and what should be true when the work is done, such as "the test in cart.test.ts passes". Tell the AI whether to edit files in place or only suggest changes. Name the mode if the tool has several, such as ask mode or agent mode.
