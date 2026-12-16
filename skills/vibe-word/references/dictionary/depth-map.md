---
term: "depth map"
slug: depth-map
aliases: ["z-depth pass", "depth pass", "ControlNet depth"]
fields: [ai-image-video, game-design]
topics: [generative-ai, 3d-graphics, cinematography]
level: beginner
short_definition: "A grayscale image where each pixel's brightness encodes distance from the camera, used for AI layout control (ControlNet), 3D fog, and lens blur."
example_prompt: "Extract a grayscale depth map from our 3D blockout and pass it to ControlNet depth (strength 0.8) so the AI renderer preserves exact room perspective and furniture placement while styling materials."
vague_phrases:
  - "the black-and-white gradient image showing which objects are close to the camera and which are far away"
  - "lock the exact 3D room layout and camera perspective when restyling an image with AI"
  - "add realistic lens blur or fog in post-production using per-pixel distance data"
ai_mistake: "An AI feeds an inverted depth map (black = near instead of white = near) into ControlNet depth, flipping foreground and background perspective."
related: [controlnet, ip-adapter, shallow-depth-of-field, displacement-mapping]
sources:
  - title: "Wikipedia — Depth map"
    url: "https://en.wikipedia.org/wiki/Depth_map"
    supports: "A depth map is an image channel encoding the distance of scene surfaces from the camera viewpoint for 3D rendering, compositing, and computer vision."
updated: 2026-12-16
---

## Explanation
A depth map is a grayscale image where pixel brightness records how close each surface is to the camera—typically bright white for foreground objects and fading through mid-gray to dark black for distant backgrounds. In AI image/video generation (ControlNet Depth), feeding a depth map from a simple 3D blockout or reference photo locks the exact spatial layout and camera perspective while letting the model completely restyle lighting and materials. Think of a topographic relief map turned sideways toward the camera: every shade of gray tells you exact distance.

## Why it exists
Text prompts alone struggle to hold exact camera perspective, furniture spacing, or foreground-background layering. Conditioning generation (or post-process fog and lens blur) on a depth map preserves 3D spatial structure faithfully.

## Where the name comes from
Depth is distance from the camera along the Z axis, and map is the 2D grayscale image storing those distances.

## When prompting AI
Verify the convention expected by your tool (most ControlNet depth models expect white = close, black = far), and pair a depth map with a lower guidance strength (`0.6–0.85`) when you want the AI to add organic micro-detail without breaking perspective.
