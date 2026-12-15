---
term: subagent
slug: subagent
aliases: [sub-agent, child agent, worker agent]
fields: [ai-agents, vibe-coding]
topics: [agents, multi-agent]
level: intermediate
short_definition: A helper agent that a main agent starts to handle one side task in its own space and report back a short result.
example_prompt: "Spawn a subagent to search src/ for every call to getUser(), and have it return only a list of file paths and line numbers, not file contents."
vague_phrases:
  - a smaller AI the main AI hands work to
  - helper bot for a side job
  - let another AI do the searching
ai_mistake: An agent without subagents reads every search result itself, which fills its context window with noise and makes it forget the real task.
related: [agent-ai, orchestration-agents, parallel-agents, spawn-process, context-window, system-prompt]
english_example: "The main agent used a subagent to read the logs and bring back only the error."
sources:
  - title: "Claude Code Docs: Create custom subagents"
    url: "https://code.claude.com/docs/en/sub-agents"
    supports: "definition of subagents; they run in their own context window with their own system prompt and return only a summary"
status: reviewed
updated: 2026-12-15
---

## Explanation
A subagent is a second agent started by the first one.
The main agent gives it a narrow job, the subagent does the work in its own separate memory, and only a short summary comes back.
Think of a manager who sends an assistant to the archive and asks for one page, not the whole box.

## Why it exists
A model can only hold a limited amount of text at once (its context window).
Searching code or reading logs produces a lot of text that the main task does not need to keep.
If the main agent does that work itself, its memory fills with clutter and it starts to lose track of the goal.
A subagent keeps the clutter in its own space and returns only the answer.

## Where the name comes from
The prefix "sub-" means "under", as in subfolder or subroutine, and "agent" is the worker.
So a subagent is an agent below another one.
The Claude Code docs describe the idea but do not give a history of the word.

## When prompting AI
Say exactly what the subagent should return, for example "a list of paths only".
Say what it may read and change, and ask for a summary of fixed length.
