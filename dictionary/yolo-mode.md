---
term: "YOLO mode"
slug: yolo-mode
aliases: ["auto-approve mode", "yolo"]
fields: [vibe-coding, ai-agents]
topics: [permissions, coding-tools]
level: intermediate
short_definition: "A setting where an AI agent runs every action, such as edits and commands, without asking you to approve each one."
example_prompt: "Run this in YOLO mode only inside the disposable sandbox folder /tmp/demo. Do not run it in my real project, and never touch ~/.ssh or any .env file."
vague_phrases:
  - "stop asking me for permission"
  - "let the AI just run everything"
ai_mistake: "An AI in this mode may run a destructive command, such as deleting files, with no chance for you to stop it."
related: [tool-approval, permissions, sandbox, human-in-the-loop, least-privilege]
sources:
  - title: "Gemini CLI: Configuration reference"
    url: "https://geminicli.com/docs/reference/configuration/"
    supports: "Describes YOLO mode as auto-approving all actions, enabled by --yolo or --approval-mode=yolo, and settings that disable it."
status: draft
updated: 2026-12-15
---

## Explanation
In YOLO mode the tool stops asking "may I run this?" and just runs everything the AI decides to do. That makes work fast, because you no longer click approve. It also means mistakes happen without a pause.
Think of a car with the brake pedal removed: faster to drive, with nothing to slow a bad turn.

## Why it exists
Approval prompts break the flow. On a long task the AI may ask dozens of times, and people start clicking yes without reading. Some users prefer to remove the prompts and limit the damage another way, such as running inside a sandbox.
The risk is real: the AI can be wrong, or can follow a harmful instruction hidden in text it reads.

## Where the name comes from
YOLO is slang for "you only live once". It is used in a joking way for doing something without caution. The Gemini CLI docs use "YOLO mode" as a setting name. The sources do not say who first used it for AI tools.

## When prompting AI
Use it only in a place where a mistake cannot hurt you, such as a sandbox or a throwaway copy. Back up your work, set limits on what may be touched, and review the result afterwards.
