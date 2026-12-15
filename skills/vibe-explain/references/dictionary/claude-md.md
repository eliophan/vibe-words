---
term: "CLAUDE.md"
slug: claude-md
fields: [vibe-coding, ai-agents]
topics: [coding-workflow, project-instructions]
related: [rules-file, memory-ai]
confused_with:
  - slug: agents-md
    difference: "CLAUDE.md follows Claude Code’s loading rules, while AGENTS.md is a shared convention supported by several coding agents."
level: beginner
short_definition: "A Markdown file Claude Code reads for standing instructions about a project, a user’s workflow or an organization’s conventions."
example_prompt: "In the project-root CLAUDE.md, document that tests run with pnpm test and point to src/cart/ for pricing logic."
vague_phrases:
  - "save our repository instructions for Claude Code"
  - "tell Claude which test command to use every time"
ai_mistake: "Claude runs npm test again because the project’s pnpm test command was explained in an earlier session."
sources:
  - title: "Claude Code Docs: How Claude remembers your project"
    url: "https://code.claude.com/docs/en/memory"
    supports: "Explains CLAUDE.md scopes and loading, instructions as context, and differences from AGENTS.md."
  - title: "AGENTS.md specification"
    url: "https://agents.md/"
    supports: "Describes the shared convention for providing project instructions to coding agents."
status: reviewed
updated: 2026-12-15
---

## Explanation
CLAUDE.md gives Claude Code instructions such as the test command and where to find important code. Think of a checklist placed by a shared workbench. Claude Code reads applicable files at launch and can pick up more specific ones when it works in subdirectories.

## Why it exists
Project conventions often live outside the code. Writing them down gives new sessions the same instructions and gives teammates a file they can review together. Claude Code treats this file as context. Use enforced settings for actions that require a hard limit.

## Where the name comes from
The filename combines Claude, the tool’s name, with .md for Markdown. The cited docs explain how the file works without tracing the naming decision.

## When prompting AI
Give the file and directory you want to update. Include concrete commands or paths, and keep temporary requests in the current prompt.
