---
term: "custom instructions"
slug: custom-instructions
aliases: ["custom instruction", "personal instructions", "user instructions"]
fields: ["ai-agents", "vibe-coding"]
topics: ["prompting", "llm-basics"]
level: beginner
short_definition: "Standing instructions you save once in an AI app so they apply to every new chat without retyping."
example_prompt: "Draft my custom instructions: I write TypeScript with strict mode, I use pnpm, keep answers under 150 words, show code first, and always say when you are unsure."
vague_phrases:
  - "make the AI always remember how I like answers"
  - "stop repeating my rules every chat"
ai_mistake: "Without saved instructions, an AI forgets your preferences each new chat and falls back to long, generic answers."
related: ["system-prompt", "agents-md", "prompt-llm"]
sources:
  - title: "OpenAI Help Center, ChatGPT Custom Instructions"
    url: "https://help.openai.com/en/articles/8096356-custom-instructions-for-chatgpt"
    supports: "Custom instructions let you share anything you want ChatGPT to consider in its response; they apply immediately to all chats and can be edited or deleted for future conversations."
status: draft
updated: 2026-12-15
---

## Explanation
Custom instructions are rules you write once and the app applies to every chat. They hold your habits: your stack, your tone, your length limit. It is like a note taped to your desk that your assistant reads before every task.

## Why it exists
A chat starts empty. Without saved rules, you retype the same preferences each time, or the AI forgets them. A saved set removes the repeat work and keeps answers consistent across chats.

## Where the name comes from
The name is plain: instructions that you customize. OpenAI's help page uses it for a ChatGPT setting. It does not describe where the phrase came from, and other tools use it for similar features.

## When prompting AI
Keep them short and specific: language, tools, format, length, and how to handle doubt. Avoid rules that conflict with each other. Review them when a result feels off, since they apply to every chat.
