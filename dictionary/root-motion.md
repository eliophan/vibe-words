---
term: "root motion"
slug: root-motion
aliases: ["motion warping", "root-driven locomotion"]
fields: [game-design]
topics: [animation, characters, game-feel]
level: intermediate
short_definition: "Driving a character's world-space movement directly from the root bone displacement authored inside an animation clip so feet never slide across the floor."
example_prompt: "Use root motion for sword attack lunges and vaulting animations with motion warping onto the target ledge, while keeping standard velocity-driven movement for responsive strafing."
vague_phrases:
  - "the character's feet slide across the floor like they are on ice during attacks or turns"
  - "let the animation clip itself control how far forward the character steps during a dodge roll"
  - "stretch a climb or finisher animation slightly so it always lands cleanly on the target"
ai_mistake: "An AI enables root motion on every movement state in an action game without blending or responsiveness tuning, making basic turning and dodging feel heavy and sluggish."
related: [skeletal-animation, animation-blending, inverse-kinematics]
sources:
  - title: "Unity Manual — How Root Motion works"
    url: "https://docs.unity3d.com/Manual/RootMotion.html"
    supports: "Root motion extracts translation and rotation from the character's root transform inside animation clips to drive world-space movement directly."
updated: 2026-12-16
---

## Explanation
Root motion reads how far the character's root bone moves inside an animation clip and applies that exact displacement to the character controller in the world, locking footsteps tightly to the ground. Motion warping adds controlled runtime scaling on top so a root-motion lunge, vault, or melee finisher adjusts slightly to reach an exact target position. Think of a real dancer taking a weighted step forward—their body travels because their foot pushed off the floor, not because an invisible treadmill slid them along.

## Why it exists
When gameplay code moves a character's capsule at a constant speed independent of the walk or attack animation, footsteps slip across the floor ("foot skating") and heavy animations lose physical weight.

## Where the name comes from
Root refers to the top-level root bone of a character's skeleton, whose authored motion drives the entire character's world transform.

## When prompting AI
State which actions should use root motion (usually committed moves like rolls, vaults, and melee combos) versus code-driven velocity (snappy strafing/jumping), and ask for motion warping if an animation needs to align cleanly with dynamic enemy or ledge positions.
