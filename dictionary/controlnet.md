---
term: ControlNet
slug: controlnet
aliases: [control net, conditioning image]
fields: [ai-image-video]
topics: [image-generation, composition]
level: intermediate
short_definition: An add-on network that makes an image model follow a control image, such as edges, depth or a pose, along with the prompt.
example_prompt: "In generate.py, add a ControlNet with an OpenPose skeleton from pose.png, set controlnet_conditioning_scale to 0.7, and generate the character in that exact pose."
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
    supports: "ControlNet adds spatial conditioning to pretrained text-to-image diffusion models, keeps the original model frozen, uses zero convolutions, and works with edges, depth, segmentation and pose"
  - title: "Hugging Face Diffusers: ControlNet"
    url: "https://huggingface.co/docs/diffusers/using-diffusers/controlnet"
    supports: "ControlNet steers a pretrained diffusion model with a structural control image such as edges, depth or pose; controlnet_conditioning_scale sets control strength"
  - title: "Hugging Face Diffusers: Text-to-image"
    url: "https://huggingface.co/docs/diffusers/using-diffusers/conditional_image_generation"
    supports: "a pose image given as conditioning input makes the model follow the pose"
status: draft
updated: 2026-12-15
---

## Explanation
ControlNet lets you give the model a second picture that fixes the structure: outlines, a depth map or a stick-figure pose.
The prompt still decides the content and style, but the layout follows your control image.
It is like a stencil: the stencil sets the shape and the paint sets the look.

## Why it exists
Text is a poor tool for exact layout. Words like "arm raised, left leg back" are often ignored or mixed up.
The model needs spatial information in a form it can read directly, which is an image.
ControlNet adds that channel without retraining the whole model, so layout control is added to a model that was only trained to follow text.

## Where the name comes from
The name joins "control" and "net" (neural network): a network that adds control to a diffusion model.
The 2023 paper is titled "Adding Conditional Control to Text-to-Image Diffusion Models".
The abstract does not explain how the name was chosen, so that part is not documented here.

## When prompting AI
Name the control type (canny edges, depth, OpenPose), give the control image and a strength such as 0.5 to 1.0.
Match the control image size to the output size.
Keep the prompt for content and style, not for layout.
