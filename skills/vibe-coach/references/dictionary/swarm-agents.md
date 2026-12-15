---
term: swarm
slug: swarm-agents
sense: many AI agents
aliases: [agent swarm, AI swarm]
fields: [ai-agents, vibe-coding]
topics: [agents, multi-agent]
level: intermediate
short_definition: A large group of simple agents that work at the same time, each on a small piece, without one worker controlling every step.
example_prompt: "Run a swarm of 20 agents, each reviewing one file in src/handlers/ for missing error handling, and give me one deduplicated list of findings."
vague_phrases:
  - a huge crowd of AIs working together
  - lots of small bots at once
  - throw many agents at the problem
ai_mistake: An AI told to "use a swarm" may start many agents with overlapping jobs, so you pay for the same work many times and get duplicate or conflicting answers.
related: [parallel-agents, orchestration-agents, subagent, agent-ai]
confused_with:
  - slug: parallel-agents
    difference: A swarm means many simple agents acting together, often with little central control, while parallel agents are a planned split of a task among a few workers.
english_example: "The swarm checked all 400 files in a few minutes, but the report had many duplicates."
sources:
  - title: "Wiktionary: swarm"
    url: "https://en.wiktionary.org/wiki/swarm"
    supports: "word from Old English swearm meaning swarm or multitude, from a root meaning to buzz or hum"
  - title: "Wikipedia: Swarm intelligence"
    url: "https://en.wikipedia.org/wiki/Swarm_intelligence"
    supports: "the expression was introduced by Jing Wang and Gerardo Beni in 1989; many simple agents following local rules without central control"
  - title: "GitHub: openai/swarm"
    url: "https://github.com/openai/swarm"
    supports: "an experimental educational multi-agent orchestration framework, now replaced by the OpenAI Agents SDK"
status: reviewed
updated: 2026-12-15
---

## Explanation
A swarm is many small workers acting together.
Each one does a simple job, and no single one understands the whole task.
Think of ants carrying a leaf: nobody leads, and the work still gets done.

## Why it exists
Some jobs are wide, not deep, such as checking hundreds of files or trying many ideas.
One agent would take a very long time, and a few planned agents might still be too few.
Using many cheap agents covers the ground fast.
The price is that coordination is hard: results overlap, agents repeat work, and cost grows with the number of agents.
So a swarm only pays off when the pieces are truly independent and the results are easy to merge.

## Where the name comes from
The English word comes from Old English *swearm*, from a root meaning "to buzz or hum", and first meant a crowd of insects such as bees.
The phrase "swarm intelligence" was introduced by Jing Wang and Gerardo Beni in 1989 for cellular robotic systems, with simple agents that follow local rules and have no central control.
The name also appears in an OpenAI example framework called Swarm, which is now replaced by the OpenAI Agents SDK.
How "swarm" became casual talk for large groups of AI agents is not documented in these sources.

## When prompting AI
Give a fixed number of agents and one small job for each.
Say how to merge and remove duplicates, and set a limit on cost or time.
