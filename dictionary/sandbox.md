---
term: "sandbox"
slug: sandbox
aliases: ["sandboxing"]
fields: [security, ai-agents, vibe-coding]
topics: [isolation, permissions]
level: intermediate
short_definition: "A restricted environment that limits a program’s access to resources such as files and the network."
example_prompt: "Check whether the sandbox can block network access and allow writes only to ./tmp. If it can, run scripts/smoke.sh there and report any blocked action."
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
    supports: "Claude Code's Bash sandbox restricts shell commands and their child processes. Built-in tools such as Read and Edit have separate permission rules."
status: reviewed
updated: 2026-12-15
---

## Explanation
A sandbox is a fenced area for running code. Inside it, the program can only touch what the fence allows, for example one folder and no network. The restrictions reduce what buggy or hostile code can affect.
Think of a child's sandpit: play freely, and the mess does not reach the house.

## Why it exists
Running code you did not write, or code an AI just generated, can delete files, leak secrets or call servers. You cannot check every line first. A sandbox gives the program only the access it needs, so a mistake has limited effect.
Check what the sandbox actually covers. Claude Code’s Bash sandbox covers shell commands and child processes. Its built-in Read and Edit tools follow separate permission rules.

## Where the name comes from
The name borrows the image of a children's sandbox, a contained place for play. The Wikipedia page describes how sandboxes work but does not document who first used the word for computing.

## When prompting AI
State the limits: which folders it may write, whether network is allowed, and what must stay out of reach. Ask the AI to say what it could not do because of the sandbox. Do not rely on a sandbox as your only protection.
