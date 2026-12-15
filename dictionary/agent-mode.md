---
term: "agent mode"
slug: agent-mode
fields: [vibe-coding, ai-agents]
topics: [coding-tools, agents]
level: beginner
short_definition: "A coding tool mode where the AI works through a task in steps: reading files, editing code and running commands until it is done."
example_prompt: "Switch to agent mode. Fix the failing test in tests/cart.test.ts: read the test, find the cause in src/cart, make the smallest change, run the test, and stop when it passes."
vague_phrases:
  - "let the AI do the whole task"
  - "make the AI edit the files by itself"
  - "just fix it and run it"
ai_mistake: "In agent mode an AI may widen the task and edit unrelated files, or declare success without running the test, if the goal and the stop condition are not given."
related: [ask-mode, plan-mode, agent-ai, tool-approval, human-in-the-loop]
confused_with:
  - slug: ask-mode
    difference: "Agent mode acts on your files and runs commands, while ask mode only answers and suggests."
sources:
  - title: "GitHub Docs: Asking GitHub Copilot questions in your IDE"
    url: "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/chat-in-ide"
    supports: "Agent mode lets Copilot autonomously accomplish a set task, using tools to read files, edit code and run commands, and correct itself."
status: draft
updated: 2026-12-15
---

## Explanation
Agent mode is the setting where the AI works on a task, not only on a question. It reads the files it needs, edits code, runs commands such as tests, looks at the result and tries again.
Think of giving a colleague a ticket and letting them work, instead of asking them one question.
The tool may ask you to approve some actions along the way.

## Why it exists
Real tasks take many steps. Fixing one bug can mean reading three files, changing two, running the tests and fixing a mistake. In a question-and-answer mode you must do every step yourself and paste the results back to the AI.
Agent mode lets the AI do the steps and see their results, so it can correct itself instead of waiting for you.

## Where the name comes from
It is a mode where the AI acts as an agent, which is a system that takes several steps toward a goal. The GitHub docs name the mode "Agent". They do not say who first used the name.

## Example
Goal: "Make `npm test` pass in the `cart` package." The agent runs the tests, reads the failure, edits `total.ts`, runs the tests again and reports what it changed.

## When prompting AI
Give a goal that can be checked, such as a test command that must pass. Name the files or folders it may change and the ones it must not touch. Say when to stop and ask you, for example before deleting files or installing packages. See the permissions entry for how to limit what the agent may do.
