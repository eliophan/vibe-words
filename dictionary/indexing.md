---
term: "indexing"
slug: indexing
sense: code search
aliases: ["codebase indexing", "workspace indexing"]
fields: [vibe-coding, ai-agents]
topics: [coding-tools, context-management]
level: intermediate
short_definition: "Scanning a project ahead of time to build a searchable index, so a tool can find relevant code quickly."
example_prompt: "Codebase indexing may miss recent edits. Search src/ directly for createOrder and list each definition and call with its file and line number."
vague_phrases:
  - "let the AI search my whole project"
  - "why can't it find the file"
ai_mistake: "An AI may trust a search result from an out-of-date or incomplete index and miss files that were added or excluded."
related: [codebase, ignore-file, at-mention, context-ai, database-index]
sources:
  - title: "Visual Studio Code Docs: How Copilot understands your workspace"
    url: "https://code.visualstudio.com/docs/agents/reference/workspace-context"
    supports: "An index helps find relevant snippets but does not put the entire workspace into each model request; results depend on tools, indexing, exclusions and your prompt."
status: reviewed
updated: 2026-12-15
---

## Explanation
Indexing builds a searchable map of project content. In VS Code, Copilot can search this index for relevant snippets to add to the model’s context.
Think of the index at the back of a book.

## Why it exists
A project can have thousands of files, far more than fit in the AI's context. Reading all of them on every question is too slow. An index lets the tool pick a small, relevant set.
The set can be wrong. VS Code's docs say an index does not send the whole workspace and that results depend on exclusions and your prompt.

## Where the name comes from
It is the act of making an index. An index in a book lists terms and where to find them. The cited page does not document the name.

## When prompting AI
If an answer misses a file, name the file or ask for a direct text search. Check which exclusions your tool supports when you want to keep generated files out of the index.
