---
term: "open weights"
slug: open-weights
aliases: ["open-weights", "open-weight model", "open weight"]
fields: ["ai-agents", "vibe-coding"]
topics: ["llm-basics", "licensing"]
level: intermediate
short_definition: "A model whose trained parameters are published so anyone can download and run it, under the terms of its license."
example_prompt: "List 3 open-weights language models that I can run on one 24 GB GPU. For each, give the license, the model size, and whether the license allows commercial use."
vague_phrases:
  - "a model I can download and run myself"
  - "free AI model with no API"
ai_mistake: "An AI calls any downloadable model open source, so you miss license limits on commercial use or on changing it."
related: ["open-source", "llm", "model-ai", "fine-tuning"]
confused_with:
  - slug: open-source
    difference: "Open weights means the trained parameters are published, while open source means the source code meets a license that allows free use, change and sharing."
sources:
  - title: "Wikipedia, Open weights"
    url: "https://en.wikipedia.org/wiki/Open_weights"
    supports: "Open weights are the publicly released learned parameters of a trained model; others can download and use it, and permission to modify, fine-tune or redistribute depends on its license."
  - title: "Wikipedia, Large language model"
    url: "https://en.wikipedia.org/wiki/Large_language_model"
    supports: "Says some LLMs are open-weight, meaning they are publicly available for download."
status: draft
updated: 2026-12-15
---

## Explanation
Open weights means the numbers a model learned are public. You can download them and run the model on your own machine. It is like receiving a finished cake: you can eat it, but you may not get the recipe or the right to sell it.

## Why it exists
A model is useful only with its weights. When a company keeps them private, users can only call it through the company's service. Releasing the weights lets others run the model locally, keep data on their own machines and test it themselves. What they may do with it still depends on the license.

## Where the name comes from
"Weights" are the numbers that set how strongly inputs affect a model's calculations, and "open" means published. Wikipedia describes the term this way and notes it is common for language and diffusion models. The page does not give a coiner or date.

## When prompting AI
Ask for the license text and terms for commercial use, not only the label. Give your hardware and the task. Ask the AI to say which parts are open: the weights, the code, the training data.
