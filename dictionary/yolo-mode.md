---
term: "YOLO mode"
slug: yolo-mode
aliases: ["yolo"]
fields: [vibe-coding, ai-agents]
topics: [permissions, coding-tools]
level: intermediate
short_definition: "An approval mode in tools such as Gemini CLI that skips interactive confirmation for tool calls."
example_prompt: "Review whether our Gemini CLI test setup enables YOLO mode. Check the launch script and sandbox settings, and report your findings without changing either."
vague_phrases:
  - "stop asking me for permission"
  - "let the AI just run everything"
ai_mistake: "An AI in this mode may run a destructive command, such as deleting files, with no chance for you to stop it."
related: [tool-approval, permissions, sandbox, human-in-the-loop, least-privilege]
sources:
  - title: "Gemini CLI: Configuration reference"
    url: "https://geminicli.com/docs/reference/configuration/"
    supports: "Describes YOLO mode as auto-approving all actions, enabled by --yolo or --approval-mode=yolo, and settings that disable it."
  - title: "Gemini CLI: CLI reference"
    url: "https://geminicli.com/docs/cli/cli-reference/"
    supports: "Documents --approval-mode=yolo, deprecates --yolo, and lists sandboxing as a separate option."
status: reviewed
updated: 2026-12-15
---

## Explanation
Gemini CLI calls this approval mode `yolo`. It skips interactive approval prompts for tool calls. Other controls, such as sandboxing, are configured separately. It is like removing a sign-off step while leaving the locked doors in place.

## Why it exists
An interactive approval stops a run until someone responds. With many repeated calls, that makes unattended work hard. Automatic approval removes that pause.
The risk is real: the AI can be wrong, or can follow a harmful instruction hidden in text it reads.

## Where the name comes from
YOLO is slang for "you only live once". It is used in a joking way for doing something without caution. The Gemini CLI docs use "YOLO mode" as a setting name. The sources do not say who first used it for AI tools.

## When prompting AI
Check active sandbox and permission settings before deciding whether to use this mode. Name the test and the files in scope, and review the resulting changes.
