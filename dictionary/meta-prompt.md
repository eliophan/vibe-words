---
term: "meta-prompt"
slug: meta-prompt
aliases: ["meta prompt", "meta-prompting", "meta prompting", "prompt generator"]
fields: ["ai-agents", "vibe-coding"]
topics: ["prompting", "llm-basics"]
level: intermediate
short_definition: "A prompt that asks a model to write or improve another prompt for a given task."
example_prompt: "Use a meta-prompt: write a prompt for an AI that reviews pull requests. It must name the checks (tests, naming, security), limit the reply to 8 bullets, and end with approve or request changes."
vague_phrases:
  - "ask the AI to write my prompt"
  - "improve my prompt for me"
ai_mistake: "An AI rewrites your prompt into a longer one with filler and drops the file names and limits that made it useful."
related: ["prompt-llm", "system-prompt", "few-shot-prompting"]
sources:
  - title: "OpenAI, Prompt generation"
    url: "https://platform.openai.com/docs/guides/prompt-generation"
    supports: "A meta-prompt instructs the model to create a good prompt from a task description or to improve an existing one."
  - title: "Prompt Engineering Guide, Meta Prompting"
    url: "https://www.promptingguide.ai/techniques/meta-prompting"
    supports: "Some sources use meta prompting for a technique that focuses on the structure and syntax of tasks rather than their content."
status: draft
updated: 2026-12-15
---

## Explanation
A meta-prompt is a prompt about prompts. You describe the task, and the model drafts a prompt you can then use. It is like asking an editor to write the brief for a writer. The word is also used for a structure-focused technique, so check which meaning a source intends.

## Why it exists
Writing a clear prompt from scratch is slow, and a blank page hides what is missing. A model can draft a first version that includes the usual parts, which you then edit with your own facts and limits.

## Where the name comes from
"Meta" here means "about itself", so a meta-prompt is a prompt about a prompt. OpenAI uses the term for prompts that generate or improve other prompts. The sources do not say who first used it.

## When prompting AI
Give the task, the audience, the output format and a success check, then ask for the prompt. Review what comes back and add real file names, numbers and limits. Run the new prompt and compare it to your own.
