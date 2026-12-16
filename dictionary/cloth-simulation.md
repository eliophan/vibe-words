---
term: "cloth simulation"
slug: cloth-simulation
aliases: ["hair simulation", "strand hair", "groom", "secondary motion"]
fields: [game-design, ai-image-video]
topics: [animation, physics, characters]
level: intermediate
short_definition: "Physically simulating flexible fabrics, capes, ribbons, or hair strands in real time so they billow and react to character movement and wind."
example_prompt: "Add GPU cloth simulation to the hero's cloak using painted pin-distance constraints and capsule colliders on the torso and legs so the fabric flows in the wind without clipping through armor."
vague_phrases:
  - "the character's cape and skirt stay stiff like cardboard or clip straight through their legs"
  - "make coats, flags, and hair sway naturally with movement and wind"
  - "real-time fabric physics with collision capsules around the body"
ai_mistake: "An AI simulates cloth against full high-polygon character meshes instead of simplified collision capsules, causing severe CPU/GPU stalls or cloth snagging."
related: [skeletal-animation, rigid-body-physics, vertex-wind]
sources:
  - title: "Wikipedia — Cloth modeling"
    url: "https://en.wikipedia.org/wiki/Cloth_modeling"
    supports: "Cloth simulation models fabric as connected masses and constraints in 3D graphics so garments react dynamically to motion, gravity, and collisions."
updated: 2026-12-16
---

## Explanation
Cloth simulation treats a cape, coat hem, banner, or hair ribbon as a flexible grid of particles linked by stretch and bend constraints that react dynamically to gravity, wind, and character acceleration. To keep the simulation fast and stable, the cloth collides against a few simple invisible capsules wrapping the character's torso and limbs rather than every armor triangle. Think of pinning a real silk scarf to a mannequin's shoulders and turning on a fan: secondary motion brings the silhouette alive effortlessly.

## Why it exists
Hand-animating flowing cloaks, hair, and flags for every possible turn, jump, and wind gust is impossible—yet rigid, glued-down fabric immediately makes 3D characters look stiff and lifeless.

## Where the name comes from
Literally running a physics simulation on virtual cloth geometry.

## When prompting AI
Ask for simplified capsule colliders, paint max-distance vertex weights (0 at pinned shoulders/waists, larger toward hems), add a teleport/velocity clamp so fast camera cuts do not explode the fabric, and disable simulation at distant LODs.
