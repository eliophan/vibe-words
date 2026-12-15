---
term: physics engine
slug: physics-engine
fields: [game-design]
topics: [physics, movement]
level: beginner
short_definition: Software that simulates motion and interactions such as gravity, collisions, and forces.
example_prompt: "Use Phaser's Arcade Physics engine in LevelScene.js. Give crates dynamic bodies and the floor a static body. With gravity enabled, a dropped crate should land and remain on the floor."
vague_phrases: ["make the crate fall and land", "give the objects realistic movement"]
ai_mistake: An AI may animate each crate along a preset path, so moving the floor leaves crates landing in midair.
related: [collision-detection, hitbox, game-loop]
sources:
  - title: "Phaser: Arcade Physics"
    url: "https://docs.phaser.io/phaser/concepts/physics/arcade"
    supports: "Documents gravity, body motion, static and dynamic bodies, and collision handling in Phaser."
  - title: "Wikipedia: Physics engine"
    url: "https://en.wikipedia.org/wiki/Physics_engine"
    supports: "Describes physics engines as software that approximates physical systems, including collision detection and rigid-body dynamics."
status: reviewed
updated: 2026-12-15
---

## Explanation
A physics engine can work out how a crate falls, hits the floor, and comes to rest as a scene changes. It is like a marble run where the track and gravity together determine the path. Games can tune the rules to get the motion they want.

## Why it exists
When bodies interact, their movement depends on where they are, how fast they are moving, and what they touch. A preset animation cannot adapt to a floor that appears at a new height. A shared simulation recalculates the result as the world changes.

## Where the name comes from
Physics names the behavior being simulated, and engine means the software that runs the simulation. The sources document this usage. The history of the phrase is undocumented in them.

## When prompting AI
Name the engine's physics system and say which bodies move on their own and which are fixed. Give a gravity value or a target motion and describe the expected response when bodies meet.
