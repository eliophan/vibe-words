---
term: system prompt
slug: system-prompt
aliases: [system message, system instructions]
fields: [ai-agents, vibe-coding]
topics: [llm-basics, prompting]
level: beginner
short_definition: Standing instructions given to an AI before the conversation starts, which set its role, tone and rules for every reply.
example_prompt: "Write a system prompt for a code review bot: it reviews only the diff, answers in at most five bullet points, and never edits files."
vague_phrases:
  - the hidden instructions for the AI
  - the rules the AI always follows
  - tell the AI to act like an expert
ai_mistake: Without a system prompt, the AI drifts between styles and roles from one reply to the next, and forgets rules you gave only in an earlier chat message.
related: [prompt-llm, context-window, prompt-injection, guardrails]
confused_with:
  - slug: prompt-llm
    difference: A system prompt is set once by the developer and applies to the whole conversation, while a normal prompt is each message the user sends.
english_example: "The system prompt tells the bot to answer only questions about our docs."
sources:
  - title: "Claude Docs: Prompting best practices (give Claude a role)"
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
    supports: "a role set in the system prompt focuses the model's behavior and tone"
  - title: "Claude Code Docs: Create custom subagents"
    url: "https://code.claude.com/docs/en/sub-agents"
    supports: "each subagent runs with its own custom system prompt"
status: reviewed
updated: 2026-12-15
---

## Explanation
A system prompt is a block of instructions that sits at the start of a conversation.
It tells the AI who it is, how to talk and what it must or must not do.
Think of the rules card a new employee reads on the first day: it applies to every task after that.

## Why it exists
Each user message is different, but the product around the model needs steady behavior.
If every rule had to be repeated in every message, users would forget some, and the behavior would change from chat to chat.
A separate place for standing rules lets the developer set the frame once, and lets the user focus on the task.
The model still reads it as plain text, so a system prompt guides the model but is not a hard lock.

## Where the name comes from
The parts are plain: "system" is the application or platform that runs the model, and "prompt" is the input text.
So it is the prompt that comes from the system side, not from the person typing.
Some APIs call this field "system" or "system message". The history of the name is not documented in the sources used here.

## When prompting AI
Put stable things in the system prompt: the role, the output format, the limits and the tools it may use.
Keep task details for the user message.
Do not put secrets in it, because users can often make a model repeat its instructions.
