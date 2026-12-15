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
related: [agents-md, claude-md, memory-ai, context-ai, project-context, permissions]
sources:
  - title: "Claude Code Docs: How Claude remembers your project"
    url: "https://code.claude.com/docs/en/memory"
    supports: "Claude Code treats CLAUDE.md as context. It can load files at launch or on demand depending on where they live."
  - title: "AGENTS.md"
    url: "https://agents.md/"
    supports: "A shared Markdown file format for instructions to coding agents."
  - title: "Gemini CLI: Provide context with GEMINI.md files"
    url: "https://geminicli.com/docs/cli/gemini-md/"
    supports: "Gemini CLI reads instructions from GEMINI.md by default and allows configurable instruction filenames."
status: reviewed
updated: 2026-12-16
---

## Explanation
A rules file gives an AI standing instructions, like a house-rules sheet on the fridge. The tool decides which files to read and when. Claude Code can read CLAUDE.md, and Gemini CLI uses GEMINI.md by default.

## Why it exists
The AI starts each session without your project's habits. Typing them again each time is slow and you forget some. A file in the repo keeps them in one place, shared by everyone.
In Claude Code, instructions in CLAUDE.md guide the model. Use settings that enforce permissions for actions that must be blocked.

## Where the name comes from
The name is plain: a file of rules. Tools use their own names, and the cited sources do not document who first called it a "rules file".

## When prompting AI
Keep it short and specific, with commands and examples. Write checkable rules, such as "run npm test before finishing". Remove rules that are out of date.
