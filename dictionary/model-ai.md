---
term: "model"
slug: model-ai
sense: AI
aliases: ["AI model", "machine learning model"]
fields: ["ai-agents", "vibe-coding"]
topics: ["llm-basics"]
level: beginner
short_definition: "The set of parameters and structure that a system uses to turn input data into predictions or outputs."
example_prompt: "Compare two model choices for classifying support tickets into 5 categories: a small fast model and a large model. For each, estimate cost per 1,000 tickets and say which is accurate enough for 90% correct."
vague_phrases:
  - "which AI should I use"
  - "the brain of the AI"
ai_mistake: "An AI treats all models as the same and does not note that a different model changes quality, speed and price for the same prompt."
related: ["llm", "inference-llm", "fine-tuning"]
sources:
  - title: "Google, Machine Learning Glossary"
    url: "https://developers.google.com/machine-learning/glossary"
    supports: "In general, a model is any mathematical construct that processes input data and returns output; it is the set of parameters and structure a system needs to make predictions."
status: draft
updated: 2026-12-15
---

## Explanation
A model is the part of an AI system that has learned from data and now turns an input into an output. A specific model is a specific version, such as one release of a language model. Think of a trained chef's skills: the same order sent to a different chef can come out different.

## Why it exists
The system must keep what it learned somewhere. A model stores that as numbers and structure, so it can be saved, copied, and used again without training each time. Different models are trained on different data and sizes, so they differ in quality, speed and price.

## Where the name comes from
In general use, a model is a simplified stand-in for something real. The Google glossary defines a machine learning model by what it does: it takes input and returns output through learned parameters and structure. The glossary does not give the history of the word.

## When prompting AI
Name the model you use when you compare results, because the same prompt can behave differently on another model. When choosing, state the task, the quality bar, the speed you need, and your budget.
