---
term: "model picker"
slug: model-picker
aliases: ["model selector", "model dropdown"]
fields: [vibe-coding, ai-agents]
topics: [coding-tools, llm-basics]
level: beginner
short_definition: "A control in an AI tool where you choose which AI model answers your request."
example_prompt: "I am switching the model picker to a smaller, faster model for renaming variables in src/utils/. Use a larger model only if a change touches more than three files."
vague_phrases:
  - "the dropdown where I pick the AI"
  - "switch to a better model"
ai_mistake: "An AI may answer as if it knows which model you picked, and give wrong claims about its own abilities or knowledge cutoff."
related: [knowledge-cutoff, context-window, ai-editor]
sources:
  - title: "GitHub Docs: Changing the AI model for Copilot Chat"
    url: "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/change-the-chat-model"
    supports: "Explains how to switch between models for Copilot Chat."
  - title: "Visual Studio Code Docs: AI in VS Code"
    url: "https://code.visualstudio.com/docs/agents/overview"
    supports: "You can choose models from multiple providers."
status: draft
updated: 2026-12-15
---

## Explanation
A model picker is the menu or dropdown where you choose the AI model for a chat or a task. Different models differ in speed, cost, how much text they can handle and how well they do hard work.
Think of choosing between a bicycle, a car and a truck for different trips.

## Why it exists
No single model is best at everything. Larger models are often better at hard problems but slower and costlier. Small models are quick for simple edits. A picker lets you match the model to the task instead of using one for everything.

## Where the name comes from
You "pick" a model from a list. The sources describe switching models but do not document the name "model picker".

## When prompting AI
Choose the model before a long task, not in the middle, because switching can change how the AI treats earlier context. Do not ask the AI which model it is; read it from the picker.
