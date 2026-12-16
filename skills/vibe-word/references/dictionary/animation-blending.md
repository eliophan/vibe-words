---
term: "animation blending"
slug: animation-blending
aliases: ["blend space", "blend tree", "motion matching", "additive animation"]
fields: [game-design]
topics: [animation, characters, game-feel]
level: beginner
short_definition: "Smoothly interpolating bone rotations between two or more animation clips—such as idle, walk, and sprint—so character movement never snaps abruptly."
example_prompt: "Build a 2D animation blending space driven by forward speed and strafe direction with foot-phase synchronization, plus an additive upper-body reload layer so the player can reload while running."
vague_phrases:
  - "character animations snap jerkily when switching from walking to running or turning"
  - "blend idle, walk, jog, and sprint smoothly based on joystick speed"
  - "play an upper-body aiming or breathing animation on top of the leg walk cycle"
ai_mistake: "An AI cross-fades two locomotion clips with different foot cycles without phase syncing, causing the character's legs to scissor awkwardly mid-stride."
related: [skeletal-animation, root-motion, state-machine, interruptible-animation]
sources:
  - title: "Unity Manual — Animation Blend Trees"
    url: "https://docs.unity3d.com/Manual/class-BlendTree.html"
    supports: "Blend trees interpolate smoothly between multiple animation clips based on continuous gameplay parameters such as speed and direction."
updated: 2026-12-16
---

## Explanation
Animation blending mixes bone transforms from multiple clips simultaneously—either cross-fading during a state transition, interpolating continuously across a 1D/2D blend space (idle → walk → run by movement speed), or layering an additive clip (like recoil or breathing) on top of base motion. Motion matching goes further by searching a library of clips every frame for the pose that best matches the player's future trajectory. Think of a DJ smoothly cross-fading two tracks synced to the same beat instead of cutting abruptly from one song to the next.

## Why it exists
Hard-cutting between discrete animation clips makes characters look robotic and stiff, while authoring separate full-body clips for every combination of speed, turn angle, and upper-body action explodes into thousands of files.

## Where the name comes from
Blending refers to weighted mathematical mixing (interpolation) of bone poses from multiple animations at once.

## When prompting AI
Specify the driving parameters (speed, turn angle), ask for foot-phase synchronization between walk and run clips, and use masked or additive layers when combining upper-body actions (shooting, waving) with lower-body locomotion.
