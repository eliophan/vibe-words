---
term: inference
slug: inference-llm
sense: running a trained model
aliases: [model inference, LLM inference]
fields: [ai-agents, deploy-ops]
topics: [llm-basics, performance]
level: intermediate
short_definition: Running a trained AI model on new input to get an output, as opposed to training the model.
example_prompt: "Compare inference cost for the two models on our 1,000-prompt test set: report average latency, tokens per second and cost per 1,000 requests."
vague_phrases:
  - when the model actually runs
  - the part where the AI answers
  - what I pay for each request
ai_mistake: An AI may mix up training and inference, and suggest retraining the model to fix a problem that only needs a different prompt or setting at run time.
related: [token-llm, fine-tuning, streaming-llm, temperature-llm, context-window]
english_example: "Inference is the expensive part because every user request runs the model."
sources:
  - title: "Wikipedia: Large language model (Inference)"
    url: "https://en.wikipedia.org/wiki/Large_language_model"
    supports: "inference is giving input to a trained model and receiving generated output; hosted inference runs on remote data centers"
  - title: "Wikipedia: Inference"
    url: "https://en.wikipedia.org/wiki/Inference"
    supports: "general meaning: reasoning from premises to logical consequences"
status: reviewed
updated: 2026-12-15
---

## Explanation
Training builds the model. Inference is using it.
Each time you send a prompt and get an answer, the model performs inference.
Think of a student: studying is training, taking the exam is inference.

## Why it exists
Training and use have very different costs and needs.
Training happens once or rarely and needs huge amounts of computing power in one place.
Inference happens on every request, for every user, and must be fast and cheap.
Without separate words, people mix them up and make poor choices, such as retraining when they only need to change a setting.

## Where the name comes from
In everyday and logical use, Wikipedia describes inference as reasoning from premises to logical consequences.
In machine learning, the word names the stage where a trained model draws a conclusion from new input, which is related to that meaning.
The sources used here do not document when or by whom machine learning adopted the word.

## When prompting AI
When you ask about speed or cost, say "inference" and give the numbers: model, prompt length, tokens per second, requests per day.
Keep training questions separate.
