---
term: "checkpoint"
slug: checkpoint
fields: [vibe-coding, ai-agents]
topics: [coding-workflow, recovery]
related: [commit-git, git-revert]
level: beginner
short_definition: "A saved point in a session or working state that you can return to."
example_prompt: "Before migrating src/parser.ts, confirm we have a recoverable checkpoint (a clean Git commit or tool rewind point) and list the files you plan to edit."
vague_phrases: ["save a point I can go back to","make it possible to undo this experiment"]
ai_mistake: "The AI assumes an undo feature covers changes made by another tool or an external service."
sources:
  - title: "Claude Code checkpointing"
    url: "https://code.claude.com/docs/en/checkpointing"
    supports: "Tracking edits and using rewind options to restore code or conversation state."
status: reviewed
updated: 2026-12-15
---

## Explanation

A saved point in a session or working state that you can return to. A checkpoint is like a save point before trying a difficult level.

## Why it exists

Several edits can leave a project in a state that is hard to reconstruct from memory. A checkpoint marks a state that can be recovered.

## Where the name comes from

A checkpoint is a named point for checking progress or returning to a known state. The source does not document the history of the term.

## When prompting AI

State what needs to be recoverable. Check whether the tool tracks shell or external edits, and use a Git commit when you need a durable fallback.
