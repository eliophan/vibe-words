---
term: "AGENTS.md"
slug: agents-md
fields: [vibe-coding, ai-agents]
topics: [coding-workflow, project-instructions]
related: [system-prompt, context-window]
level: beginner
short_definition: "A Markdown file that gives coding agents project instructions such as build commands, tests, and conventions."
example_prompt: "Read the closest AGENTS.md before editing the parser. Use its test command and report the result."
vague_phrases: ["read the repository rules first","follow our project conventions"]
ai_mistake: "The AI runs the wrong test command or ignores conventions that apply in the folder."
sources:
  - title: "AGENTS.md specification"
    url: "https://agents.md/"
    supports: "A Markdown file for instructions that coding agents need to work in a repository."
status: reviewed
updated: 2026-12-15
---

## Explanation

A Markdown file that gives coding agents project instructions such as build commands, tests, and conventions. Think of it as the instruction sheet a colleague leaves beside a shared workbench.

## Why it exists

A codebase has local conventions that a general AI model cannot know in advance.

## Where the name comes from

AGENTS names the intended readers. The .md extension identifies Markdown. The source does not document the history of the term.

## When prompting AI

Ask the agent to read the applicable file before it acts. Put stable project instructions there.
