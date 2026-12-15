---
term: "plan mode"
slug: plan-mode
fields: [vibe-coding]
topics: [coding-workflow]
level: beginner
short_definition: "A coding agent mode for inspecting a task and proposing changes before editing code."
example_prompt: "Use plan mode to trace how the profile saves. List files to change, risks, and tests. Wait for approval before editing."
vague_phrases: ["think it through before coding","look around but don't change files"]
ai_mistake: "The agent edits the first plausible file before finding the actual owner of the behavior."
sources:
  - title: "Claude Code common workflows"
    url: "https://code.claude.com/docs/en/common-workflows"
    supports: "Plan Mode explores and proposes changes before implementing them."
status: reviewed
updated: 2026-12-15
---

## Explanation

A coding agent mode for inspecting a task and proposing changes before editing code. Think of asking a mechanic for a diagnosis and an estimate before approving the repair.

## Why it exists

An agent may have permission to act immediately. Planning surfaces what it intends to change while decisions are still cheap.

## Where the name comes from

Plan means to decide how to do the work before acting. The source does not document the history of the term.

## When prompting AI

Tell the agent what to inspect and what the plan must include. Check the tool's permissions if read-only behavior matters.
