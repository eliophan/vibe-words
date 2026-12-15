---
term: LoRA
slug: lora
aliases: [Low-Rank Adaptation, LoRA adapter]
fields: [ai-image-video, ai-agents]
topics: [image-generation, fine-tuning]
level: intermediate
short_definition: A technique for adapting a pretrained model by training compact weight updates while keeping the original weights frozen.
example_prompt: "Load the LoRA at loras/my-brand-style.safetensors into the SDXL pipeline in generate.py with adapter weight 0.7, and include its trigger word 'brandstyle' in the prompt."
vague_phrases:
  - a small plugin that teaches the model my style
  - train the model on my character without retraining everything
  - the extra file you add to Stable Diffusion
ai_mistake: An AI may spend time updating all the base weights for a style change, or load an adapter without the trigger word its author specifies.
related: [fine-tuning, diffusion-model, style-reference, character-consistency]
english_example: "We loaded a LoRA adapter trained for SDXL into the existing pipeline."
sources:
  - title: "arXiv: LoRA: Low-Rank Adaptation of Large Language Models"
    url: "https://arxiv.org/abs/2106.09685"
    supports: "introduces Low-Rank Adaptation, which freezes pretrained weights and trains low-rank weight updates"
  - title: "Hugging Face Diffusers: Load LoRA weights"
    url: "https://huggingface.co/docs/diffusers/main/en/tutorials/using_peft_for_inference"
    supports: "shows loading image LoRA weights, setting adapter weights and using trigger words for specific adapters"
status: reviewed
updated: 2026-12-16
---

## Explanation
LoRA trains a set of compact updates for a pretrained model. People also call the saved updates a LoRA.
An image adapter can help a model render a particular style or character.
Think of swapping a camera filter while keeping the same camera.

## Why it exists
Updating every weight in a large model can take a lot of memory and can leave you with a full model copy for each task.
LoRA represents the updates using smaller matrices and trains those while keeping the pretrained weights fixed.
You can store and load the updates separately.

## Where the name comes from
LoRA stands for Low-Rank Adaptation. The 2021 paper introduced the technique for language models.
"Low-rank" describes how the updates are represented using smaller matrices. "Adaptation" is the adjustment of a pretrained model for another task.

## When prompting AI
Give the adapter file, its compatible base model and an adapter weight such as 0.7.
Include the trigger word if the adapter's instructions specify one. Compare outputs at a few weights if the adapter changes too much of the image.
