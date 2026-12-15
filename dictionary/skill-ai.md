---
term: "skill"
slug: skill-ai
sense: AI agents
aliases: ["agent skill"]
fields: [ai-agents, vibe-coding]
topics: [agents, project-instructions]
level: intermediate
short_definition: "A reusable package of instructions and optional resources that guides an AI agent through a kind of task."
example_prompt: "Create a Claude Code skill at .claude/skills/release-notes/SKILL.md. Have it summarize commits since the last release tag under Added, Fixed and Changed."
vague_phrases:
  - "save these steps so the AI does it the same way next time"
  - "reusable AI instructions"
ai_mistake: "An AI may repeat a long procedure in every chat from memory, and do it differently each time, instead of loading a saved skill."
related: [slash-command, agents-md, context-window, agent-ai]
sources:
  - title: "Claude Code Docs: Skills"
    url: "https://code.claude.com/docs/en/skills"
    supports: "Claude Code uses SKILL.md for skill instructions and can load a skill when relevant or when you invoke it."
  - title: "Agent Skills"
    url: "https://agentskills.io/home"
    supports: "Agent Skills are a lightweight, open format for extending agent capabilities with specialized knowledge and workflows; a skill is a folder."
status: reviewed
updated: 2026-12-15
---

## Explanation
A skill is a saved way of doing a job, written for an AI agent. It is a folder with a main instruction file, and it can include scripts or reference files. In the Agent Skills format, the main file is called SKILL.md. Claude Code can load a skill when it is relevant or when you invoke it by name.
Think of a recipe card that the cook pulls out only when making that dish.

## Why it exists
You would otherwise paste the same long instructions into every chat. That wastes space in the context window and the AI follows them differently each time. A skill gives repeated tasks a consistent starting point and can keep detailed instructions out of unrelated requests.

## Where the name comes from
The word is used in the ordinary sense: something an agent knows how to do. The sources describe the format but do not say who chose the name.

## When prompting AI
Ask for a skill when you notice you repeat the same steps. Say when it should trigger, what steps it holds, and what the output must look like. Keep it short, because everything it loads uses context.
