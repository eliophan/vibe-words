---
term: few-shot prompting
slug: few-shot-prompting
aliases: [few-shot, in-context examples, n-shot prompting, example input/output, input-output example]
fields: [ai-agents, vibe-coding]
topics: [prompting, llm-basics]
level: beginner
short_definition: Putting a few worked examples of the task inside the prompt, so the model copies the pattern without extra training.
example_prompt: "Use few-shot prompting: here are 3 examples of commit messages in our style, each with a diff and the message. Follow the same format for the diff below."
vague_phrases:
  - show the AI an example of what I want
  - make it copy this format
  - give it a sample first
  - show what goes in and what comes out
  - "here is an example of what I want"
ai_mistake: Without examples, an AI picks its own format, so each answer looks different. With bad examples, it copies their mistakes exactly.
related: [prompt-llm, chain-of-thought, fine-tuning, context-window]
confused_with:
  - slug: fine-tuning
    difference: Few-shot prompting puts examples in one prompt and changes nothing in the model, while fine-tuning trains the model on many examples.
  - slug: zero-shot-prompting
    difference: Few-shot includes a few worked examples in the prompt. Zero-shot uses a prompt without worked examples.
english_example: "Two few-shot examples were enough to make it output valid JSON."
sources:
  - title: "Brown et al.: Language Models are Few-Shot Learners (arXiv:2005.14165)"
    url: "https://arxiv.org/abs/2005.14165"
    supports: "GPT-3 paper submitted 28 May 2020; few-shot performance from a few examples without task-specific fine-tuning"
  - title: "Wikipedia: Prompt engineering"
    url: "https://en.wikipedia.org/wiki/Prompt_engineering"
    supports: "few-shot prompting as a prompt engineering technique"
status: reviewed
updated: 2026-12-15
---

## Explanation
Instead of only describing what you want, you show it.
You include two or three pairs of "input, then ideal output" and then give the new input.
The model sees the pattern and continues it. Think of handing a new colleague three finished reports and saying "like these".

## Why it exists
Words are often not enough to describe a format or a style, and the model has to guess.
Training a model for every small format would be slow and costly.
The GPT-3 paper notes that people can do a new language task from only a few examples, and that older systems usually needed thousands of examples for each task.
Showing examples in the prompt gives the model that quick guidance at the time you ask.

## Where the name comes from
The title of the 2020 GPT-3 paper, "Language Models are Few-Shot Learners", made the phrase widely known.
In it, "few-shot" means the model gets only a few examples of the task. A "shot" is one example.
The sources used here do not trace the older use of "shot" in machine learning.

## When prompting AI
Give two to five examples that are correct and varied, in the exact output format you want.
Mark where examples end and the real input starts.
