---
term: guidance scale
slug: guidance-scale
aliases: [CFG, CFG scale, classifier-free guidance]
fields: [ai-image-video]
topics: [image-generation, sampling]
level: intermediate
short_definition: A setting that controls how strongly an image or video model follows your prompt compared with generating freely.
example_prompt: "Expose guidance_scale in generate.py with a default of 7.5, and render the same prompt and seed at 3, 7.5 and 12 so I can compare prompt adherence and artifacts."
vague_phrases:
  - make it follow my prompt more
  - the image ignores what I wrote
  - the creativity slider for images
ai_mistake: An AI sets a very high guidance scale to force prompt adherence, which adds harsh artifacts and less variety, or leaves it so low that the prompt is mostly ignored.
related: [diffusion-model, negative-prompt, seed-image-generation, temperature-llm]
english_example: "At guidance scale 15 the colors looked burnt, so we went back to 7."
sources:
  - title: "Hugging Face Diffusers: Text-to-image"
    url: "https://huggingface.co/docs/diffusers/using-diffusers/conditional_image_generation"
    supports: "lower guidance_scale gives more creativity and looser prompt match; higher values follow the prompt more closely and may add artifacts if too high"
  - title: "arXiv: Classifier-Free Diffusion Guidance"
    url: "https://arxiv.org/abs/2207.12598"
    supports: "classifier-free guidance combines a conditional and an unconditional diffusion model; trades sample quality against diversity, like low temperature sampling"
status: draft
updated: 2026-12-15
---

## Explanation
Guidance scale is a dial between "follow my words closely" and "do what you like".
A low value gives loose, varied pictures. A high value sticks to the prompt but can look harsh or over-processed.
Think of a driver with a navigator: a low value means the driver mostly ignores directions, a very high value means the driver obeys every shout and drives badly.

## Why it exists
A diffusion model removes noise, but nothing in that process forces the result to match your text.
The model needs a way to push each step toward the prompt.
Classifier-free guidance does this by comparing a prediction made with the prompt and one made without it, then pushing toward the difference.
The scale says how hard to push. Pushing more raises prompt match but lowers diversity, so there is a trade-off.

## Where the name comes from
"Guidance" comes from the method that guides sampling toward a condition, and "scale" is the number that sets its strength.
The 2022 paper "Classifier-Free Diffusion Guidance" describes the method and compares the trade-off to low-temperature sampling.
It uses no name like "CFG scale" in the abstract, so who started that short form is not documented here.

## When prompting AI
Say "guidance scale" or "CFG" and give a range to test, with the seed fixed.
Different models have different good values, so ask the AI to read the model card.
If the image has burnt colors or artifacts, lower the scale before rewriting the prompt.
