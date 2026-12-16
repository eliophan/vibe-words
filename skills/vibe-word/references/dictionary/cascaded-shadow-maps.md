---
term: "cascaded shadow maps"
slug: cascaded-shadow-maps
aliases: ["CSM", "cascade blending", "shadow cascades"]
fields: [game-design]
topics: [lighting, shadows, rendering]
level: intermediate
short_definition: "Splitting camera view depth into slices, each with its own shadow map, so nearby shadows stay crisp while distant shadows cover the horizon."
example_prompt: "Configure cascaded shadow maps with 4 cascades, logarithmic split weights, and cascade blending across split boundaries so sun shadows stay sharp near the player without a visible seam 30 meters out."
vague_phrases:
  - "outdoor sun shadows are super blurry near the player because the map is huge"
  - "there is a sharp line where shadow quality suddenly drops a few meters ahead"
  - "keep sun shadows sharp up close and visible far away"
ai_mistake: "An AI uses a single huge shadow map for an outdoor directional sun, wasting resolution on distant hills while leaving nearby character shadows pixelated."
related: [shadow-map, soft-shadows, lighting]
sources:
  - title: "LearnOpenGL — Cascaded Shadow Maps (CSM)"
    url: "https://learnopengl.com/Guest-Articles/2021/CSM"
    supports: "Cascaded shadow maps divide the camera view frustum into multiple depth sub-frustums and render a separate shadow map per cascade for higher resolution near the camera."
updated: 2026-12-16
---

## Explanation
Cascaded shadow maps (CSM) divide the camera's view distance into a handful of depth slices—for example 0–10m, 10–35m, 35–120m, and 120–400m—and render a dedicated shadow map for each slice. Nearby slices pack the full texture resolution into a small area for razor-sharp shadows, while far slices stretch the same resolution across the horizon. Think of using a magnifying glass for the page in front of you and regular glasses for the street outside, blending smoothly where the two meet.

## Why it exists
A single directional sun light covers an entire outdoor world. Stretching one shadow map over hundreds of meters makes each shadow texel gigantic up close, ruining character and foliage shadows right in front of the camera.

## Where the name comes from
Cascaded describes the stepped series of nested shadow frustums ordered from nearest to farthest.

## When prompting AI
State the number of cascades (typically 3 or 4), the maximum shadow distance, and ask for cascade blending (smooth transition across split seams) and texel snapping so shadows do not shimmer when the camera moves.
