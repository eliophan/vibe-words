---
term: "rules file"
slug: rules-file
aliases: ["instructions file", "project rules"]
fields: [vibe-coding, ai-agents]
topics: [project-instructions, context-management]
level: beginner
short_definition: "A file in your project where you write standing instructions for an AI, such as conventions, commands and things not to do."
example_prompt: "Add a rules file section: tests run with npm test, use TypeScript strict mode, never edit files in dist/, and ask before adding dependencies."
vague_phrases:
  - "write down the rules so the AI follows them"
  - "stop repeating the same instructions"
ai_mistake: "Without a rules file, an AI repeats the same mistakes in each session, such as using the wrong test command or breaking project style."
related: [agents-md, memory-ai, context-ai, project-context, permissions]
sources:
  - title: "Claude Code Docs: How Claude remembers your project"
    url: "https://code.claude.com/docs/en/memory"
    supports: "CLAUDE.md files give persistent instructions, are read at the start of each session, are context and not enforced configuration."
  - title: "AGENTS.md"
    url: "https://agents.md/"
    supports: "A shared Markdown file format for instructions to coding agents."
status: draft
updated: 2026-12-15
---

## Explanation
A rules file is a text file with standing instructions for the AI. The tool loads it at the start of each session, so you do not need to repeat yourself.
Think of a house-rules sheet on the fridge that every guest reads when they arrive.
Different tools use different file names. AGENTS.md and CLAUDE.md are two examples.

## Why it exists
The AI starts each session without your project's habits. Typing them again each time is slow and you forget some. A file in the repo keeps them in one place, shared by everyone.
It is only advice: the Claude Code docs say it is context and not enforced. For hard limits, use permissions.

## Where the name comes from
The name is plain: a file of rules. Tools use their own names, and the cited sources do not document who first called it a "rules file".

## When prompting AI
Keep it short and specific, with commands and examples. Write checkable rules, such as "run npm test before finishing". Remove rules that are out of date.
