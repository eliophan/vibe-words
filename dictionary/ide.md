---
term: "IDE"
slug: ide
aliases: ["integrated development environment"]
fields: [vibe-coding, dev-slang]
topics: [coding-tools]
level: beginner
short_definition: "A program for writing software that puts an editor, a way to run code, a debugger and other development tools in one place."
example_prompt: "I use an IDE with a built-in terminal. Give me the exact command to run only tests/auth.test.ts, and tell me which line to set a breakpoint on to inspect the token."
vague_phrases:
  - "the app where I write and run my code"
  - "my coding program"
ai_mistake: "An AI may give steps for a different tool, such as menu names that do not exist in your IDE, because it was not told which one you use."
related: [ai-editor, terminal, agent-mode]
sources:
  - title: "Wikipedia: Integrated development environment"
    url: "https://en.wikipedia.org/wiki/Integrated_development_environment"
    supports: "Describes an IDE as software used to develop software that integrates editing, debugging, execution and other tools, including a terminal."
  - title: "Visual Studio Code Docs: Integrated terminal"
    url: "https://code.visualstudio.com/docs/terminal/basics"
    supports: "An example of an editor with a terminal inside it that runs commands such as git."
status: draft
updated: 2026-12-15
---

## Explanation
An IDE, short for integrated development environment, is one program where you do most of your coding work. You write code in the editor, run it, read errors and step through it with a debugger, all without switching apps.
Think of a workshop bench with the saw, the clamps and the ruler already laid out, instead of walking to a different room for each tool.
Many IDEs also have a terminal, a file list and version control tools built in.

## Why it exists
Writing software needs many separate jobs: editing text, building the program, running it, finding mistakes. If each job lives in a different program, you spend your time moving between them and copying paths and errors by hand.
An IDE joins these jobs so that the editor knows about the build and the debugger knows about the code.

## Where the name comes from
The name describes the idea: a development environment (the place where you build software) that is integrated (joined into one tool). The sources I read do not name who first used the term.

## When prompting AI
Tell the AI which IDE you use and its version if it matters. Then answers can use the right menus, shortcuts and settings. If the IDE has an AI agent, say so, and say whether the AI should only explain or may edit your files.
