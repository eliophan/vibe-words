---
term: "image-to-video"
slug: image-to-video
aliases: []
fields: [ai-image-video]
topics: [video-generation]
level: beginner
short_definition: "Generating moving footage from a still image supplied as input."
example_prompt: "Create a five-second image-to-video clip from this photo. Move only the steam and keep the framing and lighting steady."
vague_phrases: ["animate this photograph","turn this picture into a clip"]
ai_mistake: "The model invents a different composition or animates parts that should stay fixed."
sources:
  - title: "Google Cloud guide to generating videos from an image"
    url: "https://cloud.google.com/vertex-ai/generative-ai/docs/video/generate-videos-from-an-image"
    supports: "Generating a video from a supplied image"
status: reviewed
updated: 2026-12-15
---

## Explanation

An image-to-video tool starts with a still and generates motion from it. Think of asking a flipbook artist to begin with a drawing you supplied.

## Why it exists

A text-only description can miss details of a chosen shot. The still gives the generator a concrete subject and composition to start from.

## Where the name comes from

The name states the input format (image) and the output format (video). The source does not document the history of the phrase.

## When prompting AI

Name the motions to add, the details to preserve, and the clip length.
