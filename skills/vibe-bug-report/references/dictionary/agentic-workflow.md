---
term: "agentic workflow"
slug: agentic-workflow
aliases: ["agentic workflows"]
fields: ["ai-agents", "vibe-coding"]
topics: ["agents", "llm-basics"]
level: intermediate
short_definition: "A multi-step process that uses a language model and tools to complete a task."
example_prompt: "Build an agentic workflow for fixing lint errors: run `npm run lint`, fix one file per round, rerun lint after each fix, and stop at zero lint errors or after 5 rounds. Report any remaining errors."
vague_phrases:
  - "make the AI do the whole job in steps"
  - "let the AI use tools and check its own work"
ai_mistake: "An AI answers in one reply and says it is done, without running the tool or checking the result."
related: ["agent-ai", "tool-calling", "human-in-the-loop", "orchestration-agents"]
sources:
  - title: "Anthropic, Building effective agents"
    url: "https://www.anthropic.com/engineering/building-effective-agents"
    supports: "Anthropic calls both workflows and agents agentic systems; workflows run LLMs and tools through predefined code paths, while agents direct their own process and tool use; it advises the simplest solution that works."
status: reviewed
updated: 2026-12-15
---

## Explanation
An agentic workflow uses a language model and tools across several steps. One step can produce a result that the next step uses. Think of an assembly line where each station does a different part of the job.

## Why it exists
A task such as fixing code needs information from outside the model, including the files and the results of tests. A workflow passes those results to the next step so it can act on what happened.

## Where the name comes from
“Agentic” refers to acting on a task, and a “workflow” is a sequence of steps. Anthropic groups workflows and agents under “agentic systems.” The history of this exact phrase is not documented in the article.

## When prompting AI
Spell out the steps, the tools allowed, the check after each step and the stop rule, such as a maximum number of rounds. Say where the AI must ask you before continuing. Start with the simplest version that works.
