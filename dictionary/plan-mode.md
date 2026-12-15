---
term: "plan mode"
slug: plan-mode
fields: [vibe-coding, ai-agents]
topics: [coding-workflow, permissions, planning]
related: [tool-approval, specification]
level: beginner
short_definition: "A coding agent mode for inspecting a task and proposing changes before editing code."
example_prompt: "I selected plan mode in my coding tool. Inspect how the profile saves. List proposed files, risks, and tests. Wait for approval before editing."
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

Select plan mode or the appropriate permission setting in the tool before sending the prompt. A request to plan can guide the agent, but it does not change the permissions the tool enforces. Name what the plan must include.
