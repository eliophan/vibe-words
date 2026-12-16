---
term: "morph targets"
slug: morph-targets
aliases: ["blend shapes", "shape keys", "facial animation"]
fields: [game-design, ai-image-video]
topics: [animation, characters, 3d-graphics]
level: intermediate
short_definition: "Pre-sculpted deformed versions of a 3D mesh blended by scalar weights (0–1) to animate subtle facial expressions, lip-sync, and muscle flex."
example_prompt: "Drive the NPC's facial animation and lip-sync using ARKit-compatible morph targets (blend shapes) with smooth damping so visemes and eye blinks layer cleanly over skeletal head turns."
vague_phrases:
  - "animate realistic blinking, smiling, and lip-syncing on a 3D face"
  - "smoothly morph a mesh between sculpted facial expression poses using 0-to-1 sliders"
  - "blend shapes or shape keys layered on top of a character skeleton"
ai_mistake: "An AI tries to animate fine lip shapes and brow furrows using only skeletal jaw bones, leaving faces stiff and robotic."
related: [skeletal-animation, animation-blending]
sources:
  - title: "Wikipedia — Morph target animation"
    url: "https://en.wikipedia.org/wiki/Morph_target_animation"
    supports: "Morph target animation (blend shapes or shape keys) stores deformed mesh poses and interpolates vertex positions by weight, commonly paired with skeletal animation for faces."
updated: 2026-12-16
---

## Explanation
Morph targets (also called blend shapes or shape keys) store sculpted vertex-offset poses of the same 3D mesh—such as `jawOpen`, `eyeBlinkLeft`, `browUp`, or `mouthSmile`—and blend any combination of them smoothly using 0-to-1 weights at runtime. Paired with skeletal head and neck bones, they power expressive dialogue, lip-sync visemes, and corrective joint creases. Think of a clay mask with sliders for each muscle: pulling "smile" to 0.7 and "squint" to 0.4 blends both shapes seamlessly.

## Why it exists
Human facial expressions involve dozens of subtle, overlapping soft-tissue folds that rigid skeletal bones struggle to reproduce cleanly. Storing sculpted vertex deltas lets artists craft exact expressions and combine them linearly on the GPU.

## Where the name comes from
Morph comes from metamorphosis (smoothly changing shape) toward a stored target pose.

## When prompting AI
Name the naming standard (such as the 52 ARKit blend shapes for facial capture/lip-sync), confirm all targets share identical vertex count and ordering with the base mesh, and ask for corrective clamping so opposing shapes do not intersect or distort teeth.
