---
term: "custom instructions"
slug: custom-instructions
aliases: ["custom instruction", "personal instructions", "user instructions"]
fields: ["ai-agents", "vibe-coding"]
topics: ["prompting", "llm-basics"]
level: beginner
short_definition: "Preferences or rules you save in an AI app so it can use them across chats."
example_prompt: "Draft my custom instructions: I write TypeScript with strict mode, I use pnpm, keep answers under 150 words, show code first, and always say when you are unsure."
vague_phrases:
  - "make the AI always remember how I like answers"
  - "stop repeating my rules every chat"
ai_mistake: "An AI gives long, generic answers when your request omits your usual preferences for length and format."
related: ["system-prompt", "agents-md", "prompt-llm"]
sources:
  - title: "OpenAI Help Center, ChatGPT Custom Instructions"
    url: "https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions"
    supports: "Custom instructions let you share anything you want ChatGPT to consider in its response; in standard ChatGPT chats, updates apply immediately, including in existing conversations."
status: reviewed
updated: 2026-12-15
---

## Explanation
Custom instructions store preferences such as your tools, tone or answer length. The app can apply them across conversations. Think of a standing note an assistant reads before starting a task.

## Why it exists
Preferences like your usual tools and answer length often matter across several tasks. A saved setting gives the app one place to get them.

## Where the name comes from
“Custom” means tailored to your needs, and “instructions” are the directions you give. OpenAI uses the phrase for a ChatGPT setting. The history of the phrase is not documented in the help page.

## When prompting AI
Name the language, tools and format you prefer. Keep each instruction short and check that the instructions agree with each other.
