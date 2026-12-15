---
term: "first and last frames"
slug: first-and-last-frames
aliases: []
fields: [ai-image-video]
topics: [video-generation]
level: intermediate
short_definition: "Images that define the starting and ending views of a generated clip."
example_prompt: "Use the supplied first and last frames. Start with the box closed, open it gradually, and end on the supplied view of the product."
vague_phrases: ["start here and end like this","transition between these two images"]
ai_mistake: "The model changes the subject or ends the clip before it reaches the intended final view."
sources:
  - title: "Google Cloud guide to first and last video frames"
    url: "https://cloud.google.com/vertex-ai/generative-ai/docs/video/generate-videos-from-first-and-last-frames"
    supports: "Using two supplied images as video endpoints"
status: reviewed
updated: 2026-12-15
---

## Explanation

The two frames give the generator endpoints for the clip. It is like giving a flipbook artist the first and final drawings and asking them to draw the pages in between.

## Why it exists

A description may tell the model what happens while leaving the ending composition open. An ending image makes that target explicit.

## Where the name comes from

"Frame" means one still image in a video, and "first" and "last" name the endpoints. The source does not document the history of the phrase.

## When prompting AI

Supply both frames to a tool that supports them. Describe how the subject and camera should move between them.
