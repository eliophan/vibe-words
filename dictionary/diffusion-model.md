---
term: diffusion model
slug: diffusion-model
aliases: [diffusion-based model, denoising diffusion model]
fields: [ai-image-video]
topics: [image-generation, generative-models]
level: beginner
short_definition: A generative model that learns to turn random noise into an image or video by removing the noise step by step.
example_prompt: "We use a diffusion model (Stable Diffusion XL) in generate.py. Expose the number of denoising steps as a setting, default 30, and log how long each step takes."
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
    supports: "a diffusion model takes a prompt and random initial noise and iteratively removes the noise to construct an image; denoising is guided by the prompt over a predetermined number of steps"
  - title: "Wikipedia: Diffusion model"
    url: "https://en.wikipedia.org/wiki/Diffusion_model"
    supports: "definition as a latent variable generative model with a forward and reverse process; the name comes from non-equilibrium thermodynamics (diffusion); introduced in 2015; DDPM in 2020"
  - title: "arXiv: Deep Unsupervised Learning using Nonequilibrium Thermodynamics"
    url: "https://arxiv.org/abs/1503.03585"
    supports: "the method gradually destroys structure in data with a forward diffusion process and learns a reverse process; inspired by non-equilibrium statistical physics"
  - title: "arXiv: Denoising Diffusion Probabilistic Models"
    url: "https://arxiv.org/abs/2006.11239"
    supports: "diffusion probabilistic models drawing on nonequilibrium thermodynamics can produce high-quality images"
status: draft
updated: 2026-12-15
---

## Explanation
A diffusion model makes an image by starting from random noise, like TV static, and cleaning it up in many small steps.
At each step the model removes a little noise, guided by your prompt, until a picture appears.
Think of a sculptor who starts with a rough block and takes off a little stone at a time until a figure is left.

## Why it exists
Making a whole realistic image in one jump is very hard for a model: there are millions of pixel values that must fit together.
Diffusion splits the hard job into many easy ones. Each step only has to fix a small amount of noise.
The cost is speed: many passes mean more time and GPU memory. That is why image tools have settings such as steps, seed and guidance.

## Where the name comes from
The name borrows "diffusion" from physics, where things such as ink in water spread out until they are even.
Wikipedia says these models were introduced in 2015 with ideas from non-equilibrium thermodynamics.
The 2015 paper's title names "Nonequilibrium Thermodynamics", and it describes a forward process that slowly destroys structure in data and a learned reverse process that rebuilds it.
The 2020 DDPM paper made the approach produce high-quality images.
The "model" part just means a learned system.

## When prompting AI
Say "diffusion model" when you want code or advice for image or video generation, so the AI thinks about steps, seeds, guidance scale and GPU memory.
Name the exact model (for example SDXL) and the library (for example Diffusers).
Ask for settings to be configurable instead of hard-coded.
