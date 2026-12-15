---
term: seed
slug: seed-image-generation
sense: image generation
aliases: [generation seed]
fields: [ai-image-video]
topics: [image-generation, reproducibility]
level: beginner
short_definition: A value that initializes the random number generator for an image generation run, helping you repeat or compare results.
example_prompt: "In generate.py, accept a seed and create a fresh seeded CPU torch.Generator for each Diffusers call. Save the seed and generation settings with the PNG and test replay on the same setup."
vague_phrases:
  - get the same picture again
  - I liked that image, make it again with a small change
  - the random number for the image
ai_mistake: An AI may reuse one Generator across calls and expect the initial noise to repeat even though each call advances its state.
related: [diffusion-model, replay-seed, text-to-image, guidance-scale]
english_example: "Keep the seed fixed and change only the prompt, so you can see what the words did."
sources:
  - title: "Hugging Face Diffusers: Reproducibility"
    url: "https://huggingface.co/docs/diffusers/using-diffusers/reusing_seeds"
    supports: "explains using a fresh seeded Generator, recommends CPU generators for reproducibility and describes limits across hardware and software"
  - title: "Wikipedia: Random seed"
    url: "https://en.wikipedia.org/wiki/Random_seed"
    supports: "a seed initializes a pseudorandom number generator so the same generator can repeat a sequence"
status: reviewed
updated: 2026-12-16
---

## Explanation
In a diffusion pipeline, the seed helps determine the random values used to make the initial noise.
Starting a fresh generator with the same seed can help repeat an image when the model, settings and setup are the same.
Think of starting a card game with the same shuffled deck so you can try a different move.

## Why it exists
A diffusion pipeline can sample different noise on each run. That makes it harder to tell whether an image changed because you edited the prompt or because the noise changed.
Starting again from the same random generator state lets you control the noise while you change one setting.

## Where the name comes from
In random number generation, a seed starts a pseudorandom sequence. Like a seed in a garden, it is a starting point for what comes next.
The history of the name is undocumented in these sources.

## When prompting AI
Ask the AI to save the seed along with the model and generation settings, and to start a fresh generator for each comparison.
Hardware and software changes can affect results even with the same seed. For randomized software tests, see replay-seed.
