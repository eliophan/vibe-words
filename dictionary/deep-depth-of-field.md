---
term: "deep depth of field"
slug: deep-depth-of-field
aliases: ["deep focus", "deep DOF"]
fields: [ai-image-video]
topics: [image-direction]
level: beginner
short_definition: "A focus setup where a broad range of distances appears sharp."
example_prompt: "Use deep depth of field to show both the clipboard in front and the safety sign across the workshop clearly."
vague_phrases: ["keep the front and the back sharp", "make sure I can see the details across the whole room"]
ai_mistake: "The near clipboard is sharp and the sign across the room is unreadable."
related: [shallow-depth-of-field, wide-angle-lens]
sources:
  - title: "Google Cloud Veo video generation prompt guide"
    url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide#lens-and-optical-effects"
    supports: "Sharp details from the foreground to the background"
  - title: "OpenAI Sora 2 prompting guide"
    url: "https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide"
    supports: "Deep focus keeps foreground and background sharp"
status: reviewed
updated: 2026-12-16
---

## Explanation

A scene can keep nearby objects sharp while still letting you study the distance. Think of a landscape postcard where you can make out stones by your feet and trees on a distant hill.

## Why it exists

When several distances carry information, selective focus may hide some of it. A broader sharp range lets the viewer inspect the connections.

## Where the name comes from

Deep describes a large distance from the nearest sharp part to the farthest sharp part. The sources do not date the phrase.

## When prompting AI

Name two or more distances that must stay clear. Spell out any details that must remain legible.
