---
term: "terminal"
slug: terminal
aliases: ["command line", "shell window"]
fields: [vibe-coding, deploy-ops]
topics: [coding-tools, command-line]
level: beginner
short_definition: "A text window where you type commands to run programs, install packages and read their output and errors."
example_prompt: "Give me the exact terminal command to run only tests/cart.test.ts. After I run it, I will paste the full terminal output so you can read the error."
vague_phrases:
  - "the black window where I type commands"
  - "the command box"
ai_mistake: "An AI may tell you to 'run the app' without the command, or give a command for the wrong folder, because it does not know what is in your terminal."
related: [ide, agent-mode, sandbox]
sources:
  - title: "Visual Studio Code Docs: Terminal basics"
    url: "https://code.visualstudio.com/docs/terminal/basics"
    supports: "An integrated terminal starts at the workspace root and runs commands such as mkdir and git."
  - title: "Wikipedia: Terminal emulator"
    url: "https://en.wikipedia.org/wiki/Terminal_emulator"
    supports: "A terminal emulator is a program that emulates a video terminal."
status: draft
updated: 2026-12-15
---

## Explanation
A terminal is a window where you control the computer by typing text. You type a command, press Enter, and the program runs and prints its result. Developers use it to start apps, run tests, install libraries and read errors.
Think of ordering by writing a note to the kitchen instead of pointing at a menu.

## Why it exists
Many developer tools have no buttons. They are programs that take text input and give text output. A text window is the simplest way to run them, join them together and repeat the same command exactly.

## Where the name comes from
Originally a terminal was a physical device, with a screen and keyboard, connected to a larger computer. Today's terminal windows are programs that imitate it, which is why Wikipedia calls them terminal emulators. The sources do not trace the first use of the word.

## When prompting AI
Paste the command you ran and the full output, not a summary. Say which folder you were in. When an AI agent runs commands for you, say which commands are allowed and which need your approval.
