---
term: "zero-shot prompting"
slug: zero-shot-prompting
aliases: ["zero-shot", "zero shot"]
fields: ["ai-agents", "vibe-coding"]
topics: ["prompting", "llm-basics"]
level: beginner
short_definition: "Asking a model to do a task using only instructions, with no worked examples in the prompt."
example_prompt: "Zero-shot: classify each review below as positive, negative or neutral. Reply with one word per review and no examples or explanation."
vague_phrases:
  - "just ask the AI without showing it how"
  - "no examples, only instructions"
ai_mistake: "Told to follow a format with no example, an AI invents its own layout, so the output does not match what your code expects."
related: ["few-shot-prompting", "prompt-llm"]
confused_with:
  - slug: few-shot-prompting
    difference: "Zero-shot gives the model no examples, while few-shot puts a few worked examples in the prompt."
sources:
  - title: "Prompt Engineering Guide, Zero-Shot Prompting"
    url: "https://www.promptingguide.ai/techniques/zeroshot"
    supports: "Large models can do tasks from instructions alone; zero-shot ability is improved by instruction tuning and RLHF."
status: draft
updated: 2026-12-15
---

## Explanation
Zero-shot prompting means you describe the task and give no examples of the answer. Think of asking a new coworker to "sort these emails by urgency" without showing a sorted sample. Modern models can often do this from the instruction alone.

## Why it exists
Writing good examples takes time, and examples add length to every request. If the model already understands the task from its training, an instruction is enough and is faster to write. Zero-shot is the simplest place to start before adding more.

## Where the name comes from
"Shot" here means an example given to the model, so "zero-shot" means zero examples. The Prompt Engineering Guide uses "zero-shot capabilities" for tasks done from instructions alone. It does not document who first used the term.

## When prompting AI
Start zero-shot and check the output. If the format or tone is wrong, add a few examples and move to few-shot. State the output format and the labels in words, since there is no example to copy.
