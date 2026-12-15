---
term: LoRA
slug: lora
aliases: [Low-Rank Adaptation, LoRA adapter, LoRA weights]
fields: [ai-image-video, ai-agents]
topics: [image-generation, fine-tuning]
level: intermediate
short_definition: A small add-on file that changes a frozen base model's style or subject by training only a few extra weights.
example_prompt: "Load the LoRA at loras/my-brand-style.safetensors into the SDXL pipeline in generate.py with adapter weight 0.7, and include its trigger word 'brandstyle' in the prompt."
vague_phrases:
  - a small plugin that teaches the model my style
  - train the model on my character without retraining everything
  - the extra file you add to Stable Diffusion
ai_mistake: An AI retrains or fine-tunes the whole base model for a small style, or loads a LoRA but forgets its trigger word and weight, so it has little visible effect.
related: [fine-tuning, diffusion-model, style-reference, character-consistency]
english_example: "The LoRA is only 150 MB, so we keep ten of them and switch per project."
sources:
  - title: "arXiv: LoRA: Low-Rank Adaptation of Large Language Models"
    url: "https://arxiv.org/abs/2106.09685"
    supports: "LoRA freezes pretrained weights and inserts small trainable low-rank matrices; cuts trainable parameters about 10,000 times against full fine-tuning of GPT-3 175B with no extra inference latency"
  - title: "Hugging Face Diffusers: LoRA"
    url: "https://huggingface.co/docs/diffusers/main/en/tutorials/using_peft_for_inference"
    supports: "LoRA adapts a pretrained model by freezing weights and training a few new ones; load with load_lora_weights; weight 0 is the base model and 1 the full LoRA; trigger words in prompts"
status: draft
updated: 2026-12-15
---

## Explanation
A LoRA is a small file you attach to a big image model to teach it one new thing: a style, a character, a product.
The big model stays unchanged. The LoRA adds a thin layer of changes on top.
It is like a lens filter on a camera: swap filters for different looks without buying a new camera.

## Why it exists
Fully retraining a large model needs lots of data, GPU memory and storage, and gives you another huge copy.
Often the change you want is small.
The paper's idea is that the needed change can be expressed with small low-rank matrices, so you train only those.
The result is small, quick to train and easy to share or combine.

## Where the name comes from
LoRA stands for "Low-Rank Adaptation", the title of the 2021 paper that introduced it.
"Adaptation" means adjusting a pretrained model to a task, and "low-rank" describes the small matrices that carry the change.
The paper was about language models. People later used the same method for image and video models.

## When prompting AI
Give the LoRA path or name, the base model it was trained for, its weight (for example 0.7) and its trigger word.
A LoRA works only with a compatible base model, so name that as well.
Use a lower weight if the style overpowers your prompt.
