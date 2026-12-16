---
term: "shadow map"
slug: shadow-map
aliases: ["shadow maps", "shadow mapping", "shadow bias", "slope bias", "shadow acne"]
fields: [game-design]
topics: [lighting, shadows, rendering]
level: intermediate
short_definition: "A depth texture rendered from a light's viewpoint used to test whether each camera pixel is lit or blocked by closer geometry."
example_prompt: "Fix the striping on the sunlit floor by tuning the shadow map resolution to 2048x2048 and adding a small slope-scaled shadow bias without causing peter-panning under character feet."
vague_phrases:
  - "weird black stripes appear across sunlit floors"
  - "shadows look detached from the bottom of objects"
  - "dynamic shadows are jagged and blocky up close"
ai_mistake: "An AI cranks up constant shadow bias to hide shadow acne, causing shadows to detach from object bases (peter-panning) instead of balancing slope-scaled bias and resolution."
related: [cascaded-shadow-maps, soft-shadows, ray-traced-shadows, lighting]
sources:
  - title: "LearnOpenGL — Shadow Mapping"
    url: "https://learnopengl.com/Advanced-Lighting/Shadows/Shadow-Mapping"
    supports: "Shadow mapping renders scene depth from the light's perspective into a depth texture and compares fragment depth against it; finite resolution causes shadow acne fixed with a bias."
updated: 2026-12-16
---

## Explanation
A shadow map is a depth image taken from the light's point of view recording the closest surface the light can see in every direction. When the camera draws a pixel, the shader checks whether that point is farther from the light than the recorded depth; if it is, something is blocking the light, so the pixel is in shadow. Think of shining a projector from the sun's spot: anything the projector cannot see directly is hidden behind another object.

## Why it exists
Real-time games need fast dynamic shadows for moving characters and props without tracing millions of light rays every frame. Because a depth texture has finite pixel resolution, surfaces can falsely shadow themselves (shadow acne) unless a small depth offset (shadow bias or slope bias) is applied.

## Where the name comes from
Shadow is the effect being computed, and map is the 2D depth texture storing light-space distances.

## When prompting AI
Specify the shadow map resolution (such as 2048x2048), mention whether you are fixing shadow acne (striped self-shadowing) or peter-panning (detached shadows), and ask for slope-scaled bias rather than a single large constant offset.
