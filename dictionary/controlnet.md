---
term: ControlNet
slug: controlnet
aliases: [control net]
fields: [ai-image-video]
topics: [image-generation, composition]
level: intermediate
short_definition: An add-on network that guides a pretrained image diffusion model with spatial cues such as edges, depth or a pose.
example_prompt: "In generate.py, load an OpenPose ControlNet compatible with SDXL, pass pose.png as the OpenPose map, and render at controlnet_conditioning_scale=0.7. Check that both arms follow the reference pose."
vague_phrases:
  - make the character stand in this pose
  - keep the layout of my sketch
  - follow the outline of this image exactly
ai_mistake: An AI describes the pose or layout in words in the prompt, which the model often ignores, instead of passing a control image through a ControlNet.
related: [text-to-image, image-to-image, lora, diffusion-model]
english_example: "We used ControlNet with a depth map so the room's shape stayed the same."
sources:
  - title: "arXiv: Adding Conditional Control to Text-to-Image Diffusion Models"
    url: "https://arxiv.org/abs/2302.05543"
    supports: "presents ControlNet for spatial conditioning of pretrained diffusion models, with a frozen base and controls including edges, depth and poses"
  - title: "Hugging Face Diffusers: ControlNet"
    url: "https://huggingface.co/docs/diffusers/using-diffusers/controlnet"
    supports: "shows how control images guide generation and how controlnet_conditioning_scale adjusts their influence"
status: reviewed
updated: 2026-12-16
---

## Explanation
ControlNet can steer a diffusion model with an edge map, depth map or stick-figure pose.
The map guides the layout while a text prompt can describe the subject and style.
Think of a loose stencil that guides where to paint while leaving room for variation.

## Why it exists
A text prompt can describe a pose without specifying the position of every joint.
A control image supplies those spatial cues directly.
ControlNet learns to use the cues while keeping the pretrained base model's weights fixed.

## Where the name comes from
"Control" describes the spatial steering, and "net" is short for neural network.
The 2023 ControlNet paper uses the name. The history of how the authors chose it is undocumented in these sources.

## When prompting AI
Name the base model, the compatible ControlNet and the expected type of control map.
Give the desired layout and a starting conditioning scale. Check the output against the map and adjust the scale if needed.
