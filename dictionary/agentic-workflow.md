---
term: "agentic workflow"
slug: agentic-workflow
aliases: ["agentic workflows", "AI workflow", "LLM workflow"]
fields: ["ai-agents", "vibe-coding"]
topics: ["agents", "llm-basics"]
level: intermediate
short_definition: "A multi-step process where a language model and tools do several steps, such as acting, checking results and trying again."
example_prompt: "Build an agentic workflow for fixing lint errors: run `npm run lint`, fix one file at a time, rerun lint after each fix, and stop when it reports 0 errors or after 5 rounds."
vague_phrases:
  - "make the AI do the whole job in steps"
  - "let the AI use tools and check its own work"
ai_mistake: "An AI answers in one reply and says it is done, without running the tool or checking the result."
related: ["agent-ai", "tool-calling", "human-in-the-loop", "orchestration-agents"]
sources:
  - title: "Anthropic, Building effective agents"
    url: "https://www.anthropic.com/engineering/building-effective-agents"
    supports: "Anthropic calls both workflows and agents agentic systems; workflows run LLMs and tools through predefined code paths, while agents direct their own process and tool use; it advises the simplest solution that works."
status: draft
updated: 2026-12-15
---

## Explanation
An agentic workflow is a chain of steps in which a language model uses tools and looks at the results before the next step. It is like an assembly line with an inspector: each station acts, and a check decides what happens next. People use the phrase loosely, so ask which kind they mean.

## Why it exists
One reply from a model cannot read files, run tests or see what happened. Real tasks need action, feedback and correction. Putting steps and checks around the model gives it that loop, so it can fix its own mistakes before you see them.

## Where the name comes from
Anthropic uses "agentic systems" for the whole family and separates workflows, which follow predefined code paths, from agents, which decide their own steps. The phrase "agentic workflow" is common usage and the source does not define it by that exact name.

## When prompting AI
Spell out the steps, the tools allowed, the check after each step and the stop rule, such as a maximum number of rounds. Say where the AI must ask you before continuing. Start with the simplest version that works.
