---
term: "skill"
slug: skill-ai
sense: AI agents
aliases: ["agent skill", "SKILL.md"]
fields: [ai-agents, vibe-coding]
topics: [agents, project-instructions]
level: intermediate
short_definition: "A packaged folder of instructions, and sometimes scripts, that teaches an AI agent how to do one kind of task the same way each time."
example_prompt: "Create a skill named release-notes in .claude/skills/. Its SKILL.md should tell the agent to read git log since the last tag and write notes grouped as Added, Fixed, Changed."
vague_phrases:
  - "save these steps so the AI does it the same way next time"
  - "reusable AI instructions"
ai_mistake: "An AI may repeat a long procedure in every chat from memory, and do it differently each time, instead of loading a saved skill."
related: [slash-command, agents-md, context-window, agent-ai]
sources:
  - title: "Claude Code Docs: Skills"
    url: "https://code.claude.com/docs/en/skills"
    supports: "A skill is a file with instructions that Claude adds to its toolkit; Claude uses it when relevant or you invoke it directly."
  - title: "Agent Skills"
    url: "https://agentskills.io/home"
    supports: "Agent Skills are a lightweight, open format for extending agent capabilities with specialized knowledge and workflows; a skill is a folder."
status: draft
updated: 2026-12-15
---

## Explanation
A skill is a saved way of doing a job, written for an AI agent. It is a folder with a main instruction file, and it can include scripts or reference files. The agent loads it when the task matches, or you call it by name.
Think of a recipe card that the cook pulls out only when making that dish.

## Why it exists
You would otherwise paste the same long instructions into every chat. That wastes space in the context window and the AI follows them differently each time. Keeping the instructions in a skill means they load only when needed, and every run starts from the same text.

## Where the name comes from
The word is used in the ordinary sense: something an agent knows how to do. The sources describe the format but do not say who chose the name.

## When prompting AI
Ask for a skill when you notice you repeat the same steps. Say when it should trigger, what steps it holds, and what the output must look like. Keep it short, because everything it loads uses context.
