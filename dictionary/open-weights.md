---
term: "open weights"
slug: open-weights
aliases: ["open-weights", "open-weight model", "open weight"]
fields: ["ai-agents", "vibe-coding"]
topics: ["llm-basics", "licensing"]
level: intermediate
short_definition: "Trained model parameters made available for download, with permissions set by the release terms."
example_prompt: "List 3 open-weights language models that I can run on one 24 GB GPU. For each, give the license, the model size, and whether the license allows commercial use."
vague_phrases:
  - "a model I can download and run myself"
  - "free AI model with no API"
ai_mistake: "An AI calls any downloadable model open source, so you miss license limits on commercial use or on changing it."
related: ["open-source", "llm", "model-ai", "fine-tuning"]
confused_with:
  - slug: open-source
    difference: "An open-weight release provides trained parameters. The Open Source AI Definition also requires code, training-data information and rights to use, study, modify and share."
sources:
  - title: "OpenAI, Introducing gpt-oss"
    url: "https://openai.com/index/introducing-gpt-oss/"
    supports: "Documents two open-weight models released for download and local use under the Apache 2.0 license."
  - title: "Open Source Initiative, The Open Source AI Definition"
    url: "https://opensource.org/ai/open-source-ai-definition"
    supports: "Defines weights as learned parameters and lists code, training-data information and permissions required for Open Source AI."
status: reviewed
updated: 2026-12-15
---

## Explanation
Open weights are the learned numbers made available for download. You can use them with compatible software and hardware to run a model. Think of getting a set of templates cut to size so you can make copies, even if the plans used to design those templates were never published.

## Why it exists
A hosted model runs on someone else’s hardware, where the provider controls what can be run and how. Making the weights available lets people run and test the model on hardware they control. The terms of release determine what they may do with it.

## Where the name comes from
“Weights” are learned numbers used in a model’s calculations, and “open” refers to making them available. The cited sources document these uses. The history of the phrase is not documented there.

## When prompting AI
Ask for the license text and terms for commercial use, not only the label. Give your hardware and the task. Ask the AI to say which parts are open: the weights, the code, the training data.
