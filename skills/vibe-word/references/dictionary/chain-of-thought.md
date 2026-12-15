---
term: chain of thought
slug: chain-of-thought
aliases: [CoT, chain-of-thought prompting, step-by-step reasoning]
fields: [ai-agents, vibe-coding]
topics: [prompting, llm-reliability]
level: intermediate
short_definition: Having a model write out its reasoning steps before the final answer, which helps it solve problems that need several steps.
example_prompt: "Use chain of thought: work through the invoice total step by step, then put the answer on the last line as Answer: <number>."
vague_phrases:
  - make the AI think step by step
  - show its reasoning
  - slow down and think before answering
ai_mistake: An AI that answers at once on a multi-step problem, such as pricing rules or date math, often lands on a wrong number because it skipped the middle steps.
related: [few-shot-prompting, prompt-llm, hallucination, token-llm, inference-llm]
english_example: "Asking for the steps first fixed the wrong total in the invoice script."
sources:
  - title: "Wei et al.: Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (arXiv:2201.11903)"
    url: "https://arxiv.org/abs/2201.11903"
    supports: "the term and method; submitted 28 Jan 2022; a series of intermediate reasoning steps improves complex reasoning"
status: reviewed
updated: 2026-12-15
---

## Explanation
Chain of thought means the model writes the middle steps, not only the answer.
Like a math teacher who says "show your work", it forces the path to be visible.
Each step then becomes input for the next one.

## Why it exists
A model writes one token at a time, and each token comes from the text before it.
If the answer needs several steps and the model must jump straight to the end, there is no room for the middle steps to happen.
Writing the steps puts the partial results into the text, where the model can use them.
The 2022 paper reports that this improves arithmetic, commonsense and symbolic reasoning in large models.
It does not guarantee the steps are true, so the reasoning still needs checking.

## Where the name comes from
The 2022 paper by Jason Wei and colleagues introduced chain-of-thought prompting for language models, defining a chain of thought as "a series of intermediate reasoning steps".
The image is a chain: each link is one step, joined to the next.
The paper's method gives examples with such steps in the prompt, called chain of thought prompting.

## When prompting AI
Ask for the steps first and the answer last, in a fixed place you can read or parse.
Check the steps, not only the final line. Many current models reason by default, so you may not need to ask.
