---
term: "context"
slug: context-ai
sense: AI prompts
aliases: ["prompt context"]
fields: [vibe-coding, ai-agents]
topics: [context-management, llm-basics]
level: beginner
short_definition: "Everything an AI can see when it answers: your messages, attached files, instructions and the results of its own actions."
example_prompt: "Before you change anything, list what is in your context right now: which files you have read, which rules you follow, and what you are guessing."
vague_phrases:
  - "the AI forgot what I told it"
  - "give the AI more background"
ai_mistake: "An AI answers from the context it has. When the right file or rule is missing, it may guess and sound confident."
related: [context-window, context-rot, rules-file, at-mention, project-context, grounding]
sources:
  - title: "Anthropic: Effective context engineering for AI agents"
    url: "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"
    supports: "Context engineering is about curating what information enters the model's limited attention budget at each step."
  - title: "Claude Docs: Context windows"
    url: "https://platform.claude.com/docs/en/build-with-claude/context-windows"
    supports: "The context window is all the text a model can reference when generating a response, including the response itself."
status: draft
updated: 2026-12-15
---

## Explanation
Context is what is in front of the AI at the moment it answers. It is the text it was given: your messages, files it read, rules and tool results. The AI has no other view of your project.
Think of a desk. The AI can only work with the papers on it.

## Why it exists
A language model does not look up your project by itself. It works from the text in its input. If the facts it needs are missing, it fills the gap with likely guesses. If too much unrelated text is there, the useful part gets harder to find.
So the quality of an answer depends strongly on what you put in context.

## Where the name comes from
"Context" comes from ordinary English: the surrounding information that gives something its meaning. The cited sources use it for what the model is given, and do not trace the word's origin.

## When prompting AI
Add the files, errors and rules that matter, and leave out the ones that do not. Name files exactly. If a chat gets long, start a fresh one with a short summary.
