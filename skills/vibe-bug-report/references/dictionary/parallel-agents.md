---
term: parallel agents
slug: parallel-agents
aliases: [concurrent agents, multiple agents in parallel]
fields: [ai-agents, vibe-coding]
topics: [agents, multi-agent, concurrency]
level: intermediate
short_definition: Several agents working on separate parts of a task at the same time instead of one after another.
example_prompt: "Use parallel agents: three agents, one per directory (packages/api, packages/web, packages/cli), each fixing lint errors only in its own directory, then merge the results."
vague_phrases:
  - run a lot of AIs at once
  - do these jobs at the same time
  - split the work between several agents
ai_mistake: An AI asked to run agents in parallel often lets them edit the same files, so their changes overwrite each other or conflict at merge time.
related: [subagent, orchestration-agents, spawn-process, swarm-agents, race-condition]
confused_with:
  - slug: swarm-agents
    difference: Parallel agents are a few workers given planned, separate jobs, while a swarm is many simple agents acting at once, often with less central control.
english_example: "Three agents ran in parallel, so the whole refactor took ten minutes instead of thirty."
sources:
  - title: "Wikipedia: Parallel computing"
    url: "https://en.wikipedia.org/wiki/Parallel_computing"
    supports: "parallel computing: many calculations or processes carried out simultaneously; large problems divided into smaller ones"
  - title: "Wikipedia: Multi-agent system"
    url: "https://en.wikipedia.org/wiki/Multi-agent_system"
    supports: "systems of several interacting agents"
status: reviewed
updated: 2026-12-15
---

## Explanation
Parallel agents work side by side, not in a line.
You split a big job into pieces that do not depend on each other, and give each piece to its own agent.
Think of three cashiers serving three queues, instead of one cashier serving everyone.

## Why it exists
Agents are slow, because each step waits for a model reply or a tool.
When the pieces of a task are independent, waiting for them one by one wastes time.
The catch is that agents can share things: files, a database, a branch.
When they do, one agent's change can break another's work. So the real skill is to cut the task along lines where nothing is shared.

## Where the name comes from
"Parallel" is the older word from computing, where Wikipedia defines parallel computing as many calculations or processes carried out at the same time.
It describes lines that run side by side and never meet.
"Parallel agents" simply joins that idea to agents. No single coiner is documented.

## When prompting AI
Say how to split the work, such as one agent per folder, and say what each may touch.
Add a merge step and a check, for example "run the full test suite after merging".
