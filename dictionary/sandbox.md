---
term: "sandbox"
slug: sandbox
aliases: ["sandboxing"]
fields: [security, ai-agents, vibe-coding]
topics: [isolation, permissions]
level: intermediate
short_definition: "A restricted environment where a program runs with limited access to files, network and other resources, so mistakes stay contained."
example_prompt: "Run the generated install script inside a sandbox with no network access and write access only to ./tmp. Show me what it tried to read before I run it for real."
vague_phrases:
  - "a safe place to try things"
  - "run it without risking my computer"
ai_mistake: "An AI may say a command is safe because it ran in a sandbox, when that sandbox was not turned on or could still reach your real files."
related: [permissions, yolo-mode, cloud-agent, least-privilege, tool-approval]
sources:
  - title: "Wikipedia: Sandbox (computer security)"
    url: "https://en.wikipedia.org/wiki/Sandbox_(computer_security)"
    supports: "A sandbox runs software in a restricted operating system environment that controls the resources it can use."
  - title: "Claude Code Docs: Bash sandboxing"
    url: "https://code.claude.com/docs/en/sandboxing"
    supports: "A sandbox is a set of limits the operating system puts on a running program; it is off until enabled and is not a full security boundary."
status: draft
updated: 2026-12-15
---

## Explanation
A sandbox is a fenced area for running code. Inside it, the program can only touch what the fence allows, for example one folder and no network. If the code is buggy or hostile, the damage stays inside the fence.
Think of a child's sandpit: play freely, and the mess does not reach the house.

## Why it exists
Running code you did not write, or code an AI just generated, can delete files, leak secrets or call servers. You cannot check every line first. A sandbox gives the program only the access it needs, so a mistake has limited effect.
A sandbox is a limit, not a guarantee. Setup errors and escapes exist, and the Claude Code docs say their sandbox is not a security boundary.

## Where the name comes from
The name borrows the image of a children's sandbox, a contained place for play. The Wikipedia page describes how sandboxes work but does not document who first used the word for computing.

## When prompting AI
State the limits: which folders it may write, whether network is allowed, and what must stay out of reach. Ask the AI to say what it could not do because of the sandbox. Do not rely on a sandbox as your only protection.
