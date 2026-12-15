---
term: "model"
slug: model-ai
sense: AI
aliases: ["AI model", "machine learning model"]
fields: ["ai-agents", "vibe-coding"]
topics: ["llm-basics"]
level: beginner
short_definition: "A system of rules or learned patterns that turns input data into a prediction or other output."
example_prompt: "Compare two model choices for classifying support tickets into five categories. Name the models, estimate each cost per 1,000 tickets from published rates, and describe how to test for 90% accuracy on labeled tickets."
vague_phrases:
  - "which AI should I use"
  - "the brain of the AI"
ai_mistake: "An AI treats all models as the same and does not note that a different model changes quality, speed and price for the same prompt."
related: ["llm", "inference-llm", "fine-tuning"]
sources:
  - title: "Google, Machine Learning Glossary"
    url: "https://developers.google.com/machine-learning/glossary"
    supports: "In general, a model is any mathematical construct that processes input data and returns output; it is the set of parameters and structure a system needs to make predictions."
status: reviewed
updated: 2026-12-15
---

## Explanation
A machine learning model uses patterns learned from data to turn inputs into outputs. For instance, it can assign a category to a support ticket. Think of a trained chef using what they have learned to turn an order into a meal.

## Why it exists
Writing rules for every possible input takes a lot of work. Training can capture patterns from examples, and the resulting model can apply those patterns to new inputs.

## Where the name comes from
A “model” is a representation of something. In machine learning it captures patterns that can be applied to new examples. The history of the term is not documented in the cited glossary.

## When prompting AI
Name the model you use when you compare results, because the same prompt can behave differently on another model. When choosing, state the task, the quality bar, the speed you need, and your budget.
