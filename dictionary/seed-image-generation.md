---
term: seed
slug: seed-image-generation
sense: image generation
aliases: [generation seed]
fields: [ai-image-video]
topics: [image-generation, reproducibility]
level: beginner
short_definition: A number that fixes the starting random noise of an image generation, so the same inputs can give the same picture again.
example_prompt: "In generate.py, accept a seed parameter, create a CPU torch.Generator with that seed, and save the seed in the output filename so I can regenerate the same image."
vague_phrases:
  - get the same picture again
  - I liked that image, make it again with a small change
  - the random number for the image
ai_mistake: An AI leaves the seed unset or reuses one Generator across calls, so the same seed gives different images and good results cannot be repeated.
related: [diffusion-model, replay-seed, text-to-image, guidance-scale]
english_example: "Keep the seed fixed and change only the prompt, so you can see what the words did."
sources:
  - title: "Hugging Face Diffusers: Reproducibility"
    url: "https://huggingface.co/docs/diffusers/using-diffusers/reusing_seeds"
    supports: "diffusion is random and gives a different output each time; a seeded Generator controls the initial noise; use a CPU Generator for reproducibility; a Generator's state changes after use; randomness is not guaranteed even with an identical seed"
  - title: "Hugging Face Diffusers: Text-to-image"
    url: "https://huggingface.co/docs/diffusers/using-diffusers/conditional_image_generation"
    supports: "a torch.Generator with a manual seed should return the same result each time"
  - title: "Wikipedia: Random seed"
    url: "https://en.wikipedia.org/wiki/Random_seed"
    supports: "a seed initializes a pseudorandom number generator; the output is completely determined by the seed"
status: draft
updated: 2026-12-15
---

## Explanation
Every AI image starts from random noise. The seed is the number that picks that noise.
Same seed, same prompt, same settings, same model usually means the same image.
It is like a lottery draw with a recorded ticket number: with the number you can replay the same draw.

## Why it exists
Without a seed, each run starts from new noise, so you cannot return to an image you liked or test one change at a time.
If you change the prompt and the noise together, you cannot tell which change made the difference.
A fixed seed holds the noise constant, so only your changes matter.
The reason this works is that a computer's "random" numbers come from a deterministic formula that starts at a seed.

## Where the name comes from
The word is borrowed from random number generation, where a seed starts a pseudorandom sequence.
Wikipedia defines it that way but does not explain why the word "seed" was chosen, so the history of the name is not documented here.
Plainly, a seed is a small starting thing that the rest grows from.

## When prompting AI
Ask the AI to expose the seed, log it, and store it with each image.
Say which seed to keep fixed while you compare prompts or settings.
Remember that a different GPU, library version or model can still change the result, even with the same number.
For tests that use random data, see replay-seed.
