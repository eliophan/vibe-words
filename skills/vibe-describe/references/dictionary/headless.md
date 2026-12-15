---
term: headless
slug: headless
aliases: [headless mode, non-interactive mode]
fields: [ai-agents, deploy-ops, backend-database]
topics: [agents, automation]
level: intermediate
short_definition: Running a program without a screen or window, taking input from code or command-line options and returning text, files, or an exit code.
example_prompt: "Run the agent in headless mode in CI: `claude -p` with the prompt from prompt.txt, allow only Read and Edit, and fail the job if it exits with an error."
vague_phrases:
  - run it without opening the app
  - run in the background with no window
  - use the AI from a script
ai_mistake: An AI that assumes a screen exists may ask a question or wait for a click, so a headless job hangs forever.
related: [agent-ai, spawn-process, human-in-the-loop, streaming-llm]
english_example: "We run the browser tests headless on the server because it has no display."
sources:
  - title: "Wikipedia: Headless software"
    url: "https://en.wikipedia.org/wiki/Headless_software"
    supports: "headless software works on a device without a graphical user interface"
  - title: "Wiktionary: headless"
    url: "https://en.wiktionary.org/wiki/headless"
    supports: "headless for objects without a physical head, such as a nail or screw; figurative meaning: without leadership"
  - title: "Claude Code Docs: Run Claude Code programmatically"
    url: "https://code.claude.com/docs/en/headless"
    supports: "non-interactive mode with claude -p for scripts and CI/CD"
status: reviewed
updated: 2026-12-15
---

## Explanation
A headless program has no visible interface.
You start it with a command, it does its work, and it returns text or a status code.
Think of a vending machine with no screen where you only press the code: it works, but nobody watches it.

## Why it exists
Many places where software runs have no screen: servers, build machines and scheduled jobs.
A program that needs a window or a person to click cannot run there.
Headless mode removes the human interface so the same tool can run inside scripts, tests and pipelines.
For AI agents, it also means nobody can answer a question, so the permissions and the task must be set before the run starts.

## Where the name comes from
The "head" stands for the part you look at and use: the screen, window or interface.
Wikipedia defines headless software as software that works on a device without a graphical user interface.
Wiktionary also lists "headless" for objects lacking a physical head, such as a nail or screw, and figuratively for lacking leadership.
The first person to use it this way is not documented in these sources.

## When prompting AI
Say "headless" and add what to do when input is needed: fail, use a default, or stop.
Ask for clear exit codes and log output, since no one will see a screen.
