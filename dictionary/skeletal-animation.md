---
term: "skeletal animation"
slug: skeletal-animation
aliases: ["rigging", "skinning", "control rig", "animation retargeting"]
fields: [game-design, ai-image-video]
topics: [animation, characters, 3d-graphics]
level: beginner
short_definition: "Animating a 3D character by moving a hierarchical internal skeleton of joints and bones that smoothly deforms the outer surface mesh (skin)."
example_prompt: "Set up skeletal animation for the humanoid guard with a standard bone hierarchy, skin weights capped at 4 bones per vertex, and animation retargeting so shared walk and sprint clips work across different body proportions."
vague_phrases:
  - "attach a virtual skeleton inside a 3D character model so arms and legs bend naturally"
  - "reuse the same walk and run animations across characters of different heights"
  - "shoulders pinch and tear weirdly when the character raises an arm"
ai_mistake: "An AI animates whole rigid body parts separately or exports mismatched bone naming hierarchies, causing disconnected limbs or broken animation retargeting."
related: [inverse-kinematics, animation-blending, root-motion, morph-targets]
sources:
  - title: "Wikipedia — Skeletal animation"
    url: "https://en.wikipedia.org/wiki/Skeletal_animation"
    supports: "Skeletal animation (rigging) separates a 3D character into a surface mesh and an internal hierarchical bone structure whose joint rotations deform the mesh."
updated: 2026-12-16
---

## Explanation
Skeletal animation represents a 3D character in two parts: an outer surface mesh (the skin) and a nested internal tree of joints and bones (the rig). Animators rotate joints—shoulder, elbow, wrist—and each mesh vertex follows its weighted bones smoothly, while animation retargeting maps those joint rotations onto other characters with different limb lengths. Think of a marionette with an articulated wooden skeleton inside a cloth suit: moving the elbow hinge bends the sleeve automatically.

## Why it exists
Moving every vertex of a 50,000-triangle character by hand for every frame of every action is impossible and takes gigabytes of memory. Storing compact joint rotations per frame makes animations tiny, blendable, and reusable across many characters.

## Where the name comes from
Literally animating a virtual skeleton beneath the 3D surface mesh.

## When prompting AI
Name the rig standard (such as Mixamo/Humanoid or Unreal Mannequin), cap skinning to 4 bone influences per vertex for GPU efficiency, and specify whether you need animation retargeting across multiple character proportions.
