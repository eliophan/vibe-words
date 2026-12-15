---
term: spawn
slug: spawn-process
sense: starting a process or agent
aliases: [spawn a process, spawn an agent]
fields: [ai-agents, backend-database]
topics: [agents, processes]
level: intermediate
short_definition: To start a new child process, or a new agent, from a running one, usually so it can work at the same time.
example_prompt: "Spawn a child process to run `npm run build` in packages/web, stream its output to the log, and kill it if it runs longer than 120 seconds."
vague_phrases:
  - start another AI from this one
  - launch a new process from code
  - kick off a helper in the background
ai_mistake: An AI that spawns work without a timeout or a cleanup step leaves orphan processes running after the task ends.
related: [subagent, parallel-agents, orchestration-agents, headless]
english_example: "The main agent spawns one worker per package and waits for all of them."
sources:
  - title: "Wikipedia: Spawn (computing)"
    url: "https://en.wikipedia.org/wiki/Spawn_(computing)"
    supports: "spawn loads and executes a new child process; parent may wait or continue; early use of the egg-deposition metaphor in VMS (1977)"
  - title: "Wiktionary: spawn"
    url: "https://en.wiktionary.org/wiki/spawn"
    supports: "older meaning: to produce or deposit eggs in water; recorded since 1413 from Middle English spawnen"
status: reviewed
updated: 2026-12-15
---

## Explanation
To spawn is to create something new from something running.
In an operating system, a program spawns a child process. In an agent system, a main agent spawns a helper agent.
The parent can wait for the child to finish, or carry on with its own work.
Think of a chef who calls in an assistant to chop vegetables while the chef keeps cooking.

## Why it exists
Running a slow job inside the same task can block the program or crash the whole thing if it fails.
A slow job, such as a build or a search, is better started as a separate process that runs alongside.
The cost is that a new process uses memory and must be watched, stopped and cleaned up, or it keeps running when nobody needs it.

## Where the name comes from
Wiktionary records "spawn" in English since 1413, from Middle English *spawnen*, from Old French *espandre* and Latin *expandere*, "to spread out".
Its older sense is a fish or frog releasing eggs in water, which gives the image of many new things appearing at once.
Wikipedia describes the computing "spawn" as a function that loads a new child process, notes a family of spawn functions in DOS, and traces an early use of the egg-deposition metaphor to VMS (now OpenVMS) in 1977. No individual coiner is named in these sources.

## When prompting AI
Say what to spawn, how many, and what the limit is: a timeout, a maximum count, and what happens on failure.
Ask the AI to stop or clean up every child it started.
