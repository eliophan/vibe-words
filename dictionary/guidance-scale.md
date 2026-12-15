---
term: guidance scale
slug: guidance-scale
aliases: [CFG scale]
fields: [ai-image-video]
topics: [image-generation, sampling]
level: intermediate
short_definition: A setting that controls the strength of prompt guidance during generation in models that support it.
example_prompt: "In generate.py, expose guidance_scale for the Stable Diffusion 1.5 pipeline. Render the same prompt with a freshly initialized seed of 42 at 3, 7.5 and 12. Compare prompt match and visible artifacts."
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
status: reviewed
updated: 2026-12-16
---

## Explanation
Guidance scale controls how strongly the prompt steers generation.
A higher setting can make details from the prompt show up more often, but very high settings can cause visible artifacts.
Think of turning up a singer in a mix. More volume makes the lyrics easier to hear, and too much can make the mix sound harsh.

## Why it exists
A prompt can fit many possible images, and a model can give some requested details less weight than the user wants.
Classifier-free guidance compares a prediction made with the prompt with one made without it. The scale sets how strongly their difference steers sampling.
This lets the user adjust prompt match and variety without retraining the model.

## Where the name comes from
"Guidance" refers to steering generation toward a condition. The "scale" is the number that sets its strength.
The 2022 paper describes classifier-free guidance. The history of the phrase "guidance scale" is undocumented in these sources.

## When prompting AI
Name the model and guidance setting, since supported values vary.
Ask for a few renders with the same prompt, seed and other settings. Compare which details survive and check for artifacts.
