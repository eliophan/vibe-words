---
term: "tool approval"
slug: tool-approval
aliases: [permission prompt]
fields: [vibe-coding, ai-agents]
topics: [coding-workflow, permissions]
related: [human-in-the-loop, guardrails]
level: beginner
short_definition: "An explicit permission decision about whether an AI agent may run a particular action."
example_prompt: "I set tool approval to Ask for deployment commands. Show me the command and target environment before requesting permission to run it."
vague_phrases: ["ask before running that command","don't deploy unless I say yes"]
ai_mistake: "The agent executes a command before the user sees which environment it targets."
sources:
  - title: "Claude Code permissions"
    url: "https://code.claude.com/docs/en/permissions"
    supports: "Permission rules can allow, ask about, or deny tool actions."
status: reviewed
updated: 2026-12-15
---

## Explanation

An explicit permission decision about whether an AI agent may run a particular action. Tool approval is like asking for a signature before paying an invoice.

## Why it exists

An agent can prepare an action whose effects reach beyond the current conversation. The user needs enough detail to make the decision.

## Where the name comes from

Approval means permission to proceed. Tool specifies the action interface to which the permission applies. The source does not document the history of the term.

## When prompting AI

Name actions that require approval and what details to show. Use the tool's permission settings to enforce it.
