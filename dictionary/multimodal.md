---
term: "multimodal"
slug: multimodal
aliases: ["multimodal AI", "multi-modal", "multimodal model"]
fields: ["ai-agents", "ai-image-video", "vibe-coding"]
topics: ["llm-basics"]
level: beginner
short_definition: "Able to take in or produce more than one kind of data, such as text, images, audio or video."
example_prompt: "Use a multimodal model: look at the screenshot signup-error.png and the text of form.tsx together. Tell me which field causes the red border and give a fix in 5 lines."
vague_phrases:
  - "the AI that can see pictures"
  - "AI that works with images and text together"
ai_mistake: "An AI that only handles text is given a screenshot task, so it guesses what the image shows instead of saying it cannot see it."
related: ["llm", "model-ai", "text-to-image"]
sources:
  - title: "Wikipedia, Multimodal learning"
    url: "https://en.wikipedia.org/wiki/Multimodal_learning"
    supports: "Multimodal learning integrates and processes multiple types of data, called modalities, such as text, audio, images or video; alignment and fusion are common challenges."
  - title: "Google, Machine Learning Glossary"
    url: "https://developers.google.com/machine-learning/glossary"
    supports: "Lists numbers, text, images, video and audio as different modalities."
status: reviewed
updated: 2026-12-15
---

## Explanation
A multimodal model can work with several kinds of data as inputs, outputs or both. For example, a model might take a photo and a written question and respond in text. Think of a person who reads a chart while listening to someone describe it.

## Why it exists
Real tasks mix kinds of information. A bug report has a screenshot, a log and a sentence. A model limited to text forces you to describe the picture in words and lose detail. Handling several kinds together removes that step.

## Where the name comes from
A "modality" is a type of data, such as text or audio, and "multi" means more than one. Wikipedia and the Google glossary both use the word modality this way. They do not name a coiner for "multimodal".

## When prompting AI
Attach the real image, audio or file instead of describing it. Say what to look at in it, such as "the red border on the email field". Check that your chosen model supports that kind of input.
