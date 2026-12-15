---
term: "role prompting"
slug: role-prompting
aliases: ["role prompt", "persona prompt", "persona prompting", "assigning a role"]
fields: ["ai-agents", "vibe-coding", "ai-writing-marketing"]
topics: ["prompting", "llm-basics"]
level: beginner
short_definition: "Telling a model what role to play, such as a code reviewer, so its tone and focus match that role."
example_prompt: "Role prompt: act as a senior security reviewer. Review src/auth/login.ts for injection and session bugs only. List each issue with the line number and a one-line fix, and ignore style."
vague_phrases:
  - "make the AI act like an expert"
  - "talk like a teacher"
  - "answer as an accessibility reviewer"
ai_mistake: "Without a role, an AI gives a general answer that covers everything lightly and misses the focus of a specific reviewer."
related: ["system-prompt", "prompt-llm", "target-audience-persona"]
sources:
  - title: "Claude Docs, System prompts (Give Claude a role)"
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#give-claude-a-role"
    supports: "Recommends setting a role in the system prompt to focus Claude's behavior and tone."
  - title: "Google, Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    supports: "Recommends placing role definitions (persona) in system instructions or the start of a prompt, with role examples."
status: reviewed
updated: 2026-12-15
---

## Explanation
Role prompting means giving the AI a part to play, such as "senior code reviewer" or "patient teacher". The role sets what it pays attention to and how it sounds. It is like telling an actor whether the scene is a doctor visit or a job interview.

## Why it exists
A model can answer from many points of view. With no guidance, it picks a general one. A role narrows the point of view to the one you need, so tone, depth and focus fit the job.

## Where the name comes from
The name is plain: you assign a role in the prompt. The Claude documentation describes giving the model a role, often in the system prompt. The page does not say who first used the label "role prompting".

## When prompting AI
Name the role and the task, then add limits: what to check, what to ignore, and the output format. A role does not replace facts, so still give the files or data it needs.
