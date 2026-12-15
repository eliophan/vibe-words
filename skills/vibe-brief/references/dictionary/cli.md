---
term: "CLI"
slug: cli
aliases: ["command-line interface", "command line"]
fields: [vibe-coding, deploy-ops]
topics: [terminal, tooling]
level: beginner
short_definition: "A text-based way to operate software by typing commands and flags as lines of text instead of clicking menus."
example_prompt: "Build a Node CLI tool in tools/check.ts that accepts --fix and exits with status 1 when any file fails."
vague_phrases:
  - "the text commands you run in a terminal window"
  - "run the tool from terminal arguments instead of buttons"
  - "a command-line script for the project"
ai_mistake: "An AI writes interactive prompts that block for keyboard input instead of accepting non-interactive flags for scripts and CI."
related: [terminal, exit-code, package-manager]
sources:
  - title: "Wikipedia: Command-line interface"
    url: "https://en.wikipedia.org/wiki/Command-line_interface"
    supports: "Defines a CLI as interacting with software via lines of text; traces the shift from physical switches and punched cards to teleprinters such as MIT's Whirlwind I (1951) and Teletype Model 33 (1963)."
updated: 2026-12-16
---

## Explanation
A CLI (command-line interface) lets you run programs by typing a command name, arguments, and flags as plain text rather than clicking buttons in a graphical window. It is like texting clear instructions to a fast assistant instead of pointing at icons on a board. Tools such as `git`, `npm`, and `node` are CLIs you run inside a terminal.

## Why it exists
Graphical menus are slow to repeat across dozens of files and difficult to automate on remote servers with no monitor. Text commands are concise, repeatable, scriptable in CI pipelines, and easy for both humans and coding agents to run and inspect.

## Where the name comes from
"Command-line interface" describes issuing software commands one line of text at a time—an interaction style that grew out of early teleprinter terminals such as MIT's Whirlwind I (1951) and the Teletype Model 33 (1963) replacing punched cards and switches.

## When prompting AI
Name the flags, arguments, expected output, and exit codes your CLI should support, and ask for non-interactive behavior when scripts or CI will run it.
