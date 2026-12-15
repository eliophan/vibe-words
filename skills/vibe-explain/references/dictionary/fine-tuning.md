---
term: fine-tuning
slug: fine-tuning
aliases: [fine tuning, finetuning, model tuning]
fields: [ai-agents, ai-data-analysis]
topics: [training, llm-basics]
level: advanced
short_definition: Training an already-trained AI model a little more on your own examples, so it behaves better for one specific task or style.
example_prompt: "Prepare a fine-tuning dataset of 500 support chats as JSONL with prompt and ideal answer pairs, hold out 50 for evaluation, and remove any customer emails."
vague_phrases:
  - teach the model my style
  - train the AI on my data
  - make the model specialized
ai_mistake: An AI often suggests fine-tuning to add new facts, when retrieval or a better prompt would be cheaper and easier to update.
related: [few-shot-prompting, rag, eval-llm, inference-llm]
confused_with:
  - slug: rag
    difference: Fine-tuning changes the model's weights through extra training, while RAG leaves the model unchanged and adds documents to the prompt.
  - slug: few-shot-prompting
    difference: Fine-tuning changes the model itself with extra training, while few-shot prompting only places examples in a single prompt.
english_example: "We fine-tuned a small model on our tickets so it tags them in our own categories."
sources:
  - title: "Wikipedia: Fine-tuning (deep learning)"
    url: "https://en.wikipedia.org/wiki/Fine-tuning_(deep_learning)"
    supports: "fine-tuning adapts a model trained for one task to a more specific task; a form of transfer learning; can reduce robustness"
status: reviewed
updated: 2026-12-15
---

## Explanation
A base model has learned from a huge amount of general text.
Fine-tuning continues its training on a smaller set of examples that show the behavior you want.
Think of a trained chef who spends a month learning one restaurant's recipes.

## Why it exists
A general model is good at many things but not exactly at yours: your format, your tone, your labels.
Training from zero is far too expensive, and repeating long instructions in every prompt costs tokens and is not always followed.
Fine-tuning reuses what the model already knows and adds only the difference. Wikipedia calls this transfer learning.
The trade-off is that it needs good data, and it can reduce how well the model handles inputs unlike the training examples.

## Where the name comes from
"Fine" means small and precise, and "tuning" means adjusting, as when you tune an instrument.
So fine-tuning is making small adjustments to something that already exists.
The sources used here do not document who first used the term for neural networks.

## When prompting AI
Ask first whether a prompt, examples or retrieval would solve it.
If you do fine-tune, state the data size, the format, a held-out test set and how you will measure success.
