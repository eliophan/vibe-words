---
term: "permissions"
slug: permissions
sense: AI coding tools
aliases: ["permission rules"]
fields: [vibe-coding, ai-agents, security]
topics: [permissions, coding-tools]
level: beginner
short_definition: "The rules that say which actions an AI agent may take, such as reading files, editing them or running commands, and which need your approval."
example_prompt: "In Claude Code Manual mode, show me the permissions entry to allow npm test. Tell me which commands still need approval and leave the settings alone."
vague_phrases:
  - "what the AI is allowed to do"
  - "stop it from touching other files"
ai_mistake: "An AI may treat a request in the prompt as a permission, or run an action nobody allowed, if limits exist only as text in the chat."
related: [tool-approval, least-privilege, sandbox, yolo-mode, human-in-the-loop]
sources:
  - title: "Claude Code Docs: Configure permissions"
    url: "https://code.claude.com/docs/en/permissions"
    supports: "Permission rules pre-approve, deny or require approval for specific actions; Claude Code uses a tiered system balancing power and safety."
status: reviewed
updated: 2026-12-15
---

## Explanation
Permissions control what an agent can do in its environment. For example, Claude Code rules can allow, deny or require approval for particular tool calls. The available controls depend on the tool.
Think of the key card at an office: it opens some doors and not others.

## Why it exists
An agent that can act can also act wrongly. Without limits, one wrong command can delete work or send data out. Permissions put the limit in the tool, where it is enforced, instead of in the prompt, where the AI may ignore it.
For a hard filesystem or network limit, check what the tool can enforce and what needs a sandbox.

## Where the name comes from
The word is ordinary English: permission is the act of allowing. The cited page does not document the history.

## When prompting AI
Spell out what is allowed (read, edit, which commands) and what is not (secrets, deleting, network). Put hard limits in the tool's settings, not only in your message.
