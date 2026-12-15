---
term: context window
slug: context-window
aliases: [context length, context limit]
fields: [ai-agents, vibe-coding]
topics: [llm-basics]
level: beginner
short_definition: The maximum amount of text, counted in tokens, that a model can see at once, including its own reply.
example_prompt: "This repo is too big for your context window. First list the 5 files most related to login, then read only those."
vague_phrases:
  - the AI forgot what I said earlier
  - it stopped reading my file halfway
  - it gets worse in long chats
ai_mistake: Given a huge paste, an AI may quietly work from part of it or lose track of early instructions, instead of saying the input was too large.
related: [token-llm, grounding]
english_example: "The whole log will not fit in the context window, so send only the last 200 lines."
sources:
  - title: "Claude Docs: Context windows"
    url: "https://platform.claude.com/docs/en/build-with-claude/context-windows"
    supports: "definition as working memory; input and output both count; context rot"
  - title: "Wikipedia: Large language model"
    url: "https://en.wikipedia.org/wiki/Large_language_model"
    supports: "background on how models process text as tokens"
status: reviewed
updated: 2026-12-15
---

## Explanation
It is the model's working memory for one conversation.
Your messages, attached files, tool results, and the model's answers all share this space.
As the window fills, an app may drop or summarize older material. An API can also reject an input that is already too long.
It is like a desk: you can only work with the papers that fit on it.

## Why it exists
A model answers using the context the app supplies for that turn.
Processing and storing more tokens takes more resources, and each model has a maximum context size.
Even inside the limit, more is not always better: accuracy and recall drop as the window fills, which Anthropic's docs call "context rot".
So the window is a hard budget, and choosing what goes in it is part of the skill.

## Where the name comes from
Here "context" is the material available to the model as it answers.
A "window" is a way to picture the limited view, like looking through a frame.
The cited sources describe the term's meaning without tracing its coinage.

## When prompting AI
Say "context window" when the input is large, and ask the AI to choose what to read first.
Put the most important instructions where they stay visible, and restate them in long sessions.
Start a fresh conversation, or ask for a summary, when a chat has grown long.
