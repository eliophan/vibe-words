---
term: "background agent"
slug: background-agent
aliases: ["async agent"]
fields: [ai-agents, vibe-coding]
topics: [agents, coding-tools]
level: intermediate
short_definition: "An AI agent that works on a task while you do something else, then hands back the result for you to review."
example_prompt: "Start a background agent to add input validation to src/api/signup.ts. When it finishes, it should open a pull request with tests and a short summary. I will review it later."
vague_phrases:
  - "let the AI work while I do something else"
  - "run the AI task and tell me when done"
ai_mistake: "An AI may stop and wait for answers a background agent cannot get, if the task has no clear goal, limits and finish condition."
related: [agent-mode, cloud-agent, subagent, parallel-agents, human-in-the-loop]
confused_with:
  - slug: cloud-agent
    difference: "A background agent is defined by working while you do other things, while a cloud agent is defined by running on a remote machine; one agent can be both."
sources:
  - title: "GitHub Docs: Copilot on GitHub"
    url: "https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github"
    supports: "Copilot can research a repository, plan changes and implement them in the background, in a cloud environment rather than the local IDE."
  - title: "Visual Studio Code Docs: AI in VS Code"
    url: "https://code.visualstudio.com/docs/agents/overview"
    supports: "Describes background sessions and juggling concurrent tasks in one repository."
status: reviewed
updated: 2026-12-15
---

## Explanation
A background agent keeps working after you switch away from its session. It might research a repository, edit files or run tests. GitHub Copilot can do this in the cloud, and VS Code also supports background sessions in its Chat view.
Think of giving a task to a colleague who works at another desk and sends you the result later.

## Why it exists
An agent can take many minutes on a task. Some steps, such as running tests, take time without needing input. A background session lets you switch to another task during that time. Some tools still pause for approval or clarification.

## Where the name comes from
"Background" here means work that can continue while your attention is elsewhere. The cited docs use the term without tracing its origin.

## When prompting AI
Write the goal, the files in scope, the test or check that proves it is done, and what to hand back, such as a pull request. Say what it must not do, because you will not be there to stop it.
