---
term: diffusion model
slug: diffusion-model
aliases: [diffusion-based model, denoising diffusion model]
fields: [ai-image-video]
topics: [image-generation, generative-models]
level: beginner
short_definition: A generative model that learns to reverse a gradual noising process and can use that process to turn noise into new samples.
example_prompt: "In the SDXL diffusion model pipeline in generate.py, make the denoising step count configurable with a default of 30. Log the selected count and total generation time."
vague_phrases:
  - the AI that makes pictures from noise
  - the model behind Midjourney and Stable Diffusion
  - how does the image model actually draw
ai_mistake: Without the term, an AI treats an image model like a text model and writes code for one-shot generation, ignoring steps, seeds, guidance and the GPU cost of many denoising passes.
related: [text-to-image, seed-image-generation, guidance-scale]
english_example: "A diffusion model starts from pure noise and cleans it up a little at every step."
sources:
  - title: "Hugging Face Diffusers: Text-to-image"
    url: "https://huggingface.co/docs/diffusers/using-diffusers/conditional_image_generation"
    supports: "shows text-guided generation from random initial noise over a series of denoising steps"
  - title: "arXiv: Deep Unsupervised Learning using Nonequilibrium Thermodynamics"
    url: "https://arxiv.org/abs/1503.03585"
    supports: "describes a forward diffusion process and learned reversal, inspired by nonequilibrium statistical physics"
  - title: "arXiv: Denoising Diffusion Probabilistic Models"
    url: "https://arxiv.org/abs/2006.11239"
    supports: "reports high-quality image generation with diffusion probabilistic models, including unconditional generation"
status: reviewed
updated: 2026-12-16
---

## Explanation
During training, a diffusion model learns to reverse a process that gradually adds noise to data.
For a new text-guided image, the pipeline can start with random noise and repeatedly use the model to refine it under the prompt's guidance.
Think of a sculptor shaping a rough block with a series of small cuts.

## Why it exists
A generator needs to learn how details fit together across an entire image.
Adding noise in stages breaks that learning problem into steps: the model learns how to recover structure at different noise levels.
Generation then takes repeated model passes, which adds time.

## Where the name comes from
The 2015 paper describes an iterative forward diffusion process inspired by nonequilibrium statistical physics and a learned reverse process that restores structure.
"Model" refers to the learned system that helps reverse the process.

## When prompting AI
Say "diffusion model" when you want code or advice for image or video generation, so the AI thinks about steps, seeds, guidance scale and GPU memory.
Name the exact model (for example SDXL) and the library (for example Diffusers).
Ask for settings to be configurable instead of hard-coded.
