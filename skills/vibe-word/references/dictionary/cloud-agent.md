---
term: "cloud agent"
slug: cloud-agent
fields: [ai-agents, vibe-coding]
topics: [agents, coding-tools]
level: intermediate
short_definition: "An AI agent whose tools and workspace run in a cloud environment."
example_prompt: "Use a cloud agent with access to this repo. Fix the failing test in tests/orders.test.ts, run the suite, and open a pull request with the result."
vague_phrases:
  - "run the AI on a server, not my laptop"
  - "agent that works even when my computer is off"
ai_mistake: "An AI may assume files, secrets or tools from your laptop exist in the cloud environment, so its commands fail there."
related: [background-agent, agent-mode, sandbox, parallel-agents]
confused_with:
  - slug: background-agent
    difference: "A cloud agent is defined by where it runs, on a remote machine, while a background agent is defined by working while you do other things."
sources:
  - title: "GitHub Docs: Copilot on GitHub"
    url: "https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github"
    supports: "Copilot can work in the background and run tests and linters in a cloud development environment rather than your local IDE, such as a cloud sandbox or a GitHub Actions runner."
status: reviewed
updated: 2026-12-16
---

## Explanation
A cloud agent runs tasks on cloud infrastructure instead of your own computer. For example, GitHub Copilot can edit files and run tests in a cloud sandbox or a GitHub Actions runner while you do other work.
Think of sending a task to a contractor who works in their own workshop with their own tools.

## Why it exists
Local development depends on the machine and tools you have running. A cloud environment supplies its own compute, workspace and dependencies. It still needs access to the repository and any services the task requires.

## Where the name comes from
"Cloud" refers to the infrastructure where the agent runs. The sources do not say who first used the phrase.

## When prompting AI
Name the repository, install command and test command. If tests need credentials, refer to how they are configured in the cloud environment.
