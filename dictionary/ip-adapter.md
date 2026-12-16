---
term: "IP-Adapter"
slug: ip-adapter
aliases: ["image prompt adapter", "style and face reference adapter"]
fields: [ai-image-video]
topics: [generative-ai, diffusion, consistency]
level: intermediate
short_definition: "A lightweight adapter feeding a reference image into a diffusion model's attention layers to preserve character identity, style, or lighting alongside text prompts."
example_prompt: "Attach IP-Adapter (weight 0.65) with our brand illustration reference sheet so every generated onboarding graphic keeps identical brush texture and color palette while the text prompt changes the scene."
vague_phrases:
  - "keep the exact same character face or illustration style across 10 different generated scenes"
  - "feed a visual style reference image into a diffusion pipeline alongside a text prompt"
  - "text prompts alone cannot hold consistent art direction across multiple images"
ai_mistake: "An AI sets IP-Adapter weight to 1.0, locking the layout and pose to the reference photo so tightly that the text prompt cannot change the scene."
related: [reference-image, controlnet, guidance-scale, depth-map]
sources:
  - title: "arXiv — IP-Adapter: Text Compatible Image Prompt Adapter"
    url: "https://arxiv.org/abs/2308.06721"
    supports: "IP-Adapter injects image prompt features into pretrained text-to-image diffusion models via decoupled cross-attention so visual references work seamlessly with text prompts."
updated: 2026-12-16
---

## Explanation
IP-Adapter (Image Prompt Adapter) lets a diffusion model take an image as a direct prompt alongside your text—encoding the reference photo's style, lighting, or character identity and injecting it into decoupled cross-attention layers. Unlike ControlNet (which locks exact pixel geometry like edges or poses), IP-Adapter transfers visual "vibe," palette, or identity while letting the text prompt compose brand-new scenes. Think of handing an illustrator a mood board photo and saying "draw a completely new scene, but paint it with this exact brushwork and character face."

## Why it exists
Words are notoriously imprecise at specifying exact brushwork, brand aesthetics, or facial identity across a series of images. Injecting a visual reference directly into cross-attention unlocks consistent multi-shot art direction without training a full LoRA.

## Where the name comes from
Short for *Image Prompt Adapter*—a small plug-in module that adds image-prompt capability to text-to-image diffusion models.

## When prompting AI
Tune IP-Adapter weight carefully (`0.4–0.7` lets text steer composition while holding style; higher weights lock closer to the source image), and pair it with ControlNet depth or pose if you need both consistent style and exact layout.
