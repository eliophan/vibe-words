---
term: "active ragdolls"
slug: "active-ragdolls"
aliases: ["active ragdoll"]
fields: ["game-design"]
topics: ["animation", "physics"]
level: "advanced"
short_definition: "Physics-simulated characters driven toward an animation or pose, so they react to forces instead of going limp."
example_prompt: "Create active ragdolls in Knockdown.tscn. Let the hips absorb a push and the joint drives attempt an upright pose for 500 ms."
vague_phrases: ["make a physics body try to stand up", "let the character fight against a shove"]
ai_mistake: "An AI may disable all joint drives on impact, giving the character a limp fall with no recovery attempt."
related: ["systemic-interactions", "game-feel"]
sources:
  - title: "Wikipedia, Ragdoll physics"
    url: "https://en.wikipedia.org/wiki/Ragdoll_physics"
    supports: "Describes active ragdolls as animation constrained by physics so characters do not go limp, and mentions muscle-driven and powered ragdolls such as Euphoria"
status: reviewed
updated: 2026-12-15
---

## Explanation
The body reacts to forces while joint drives keep trying to reach a pose. Think of a person bending their knees and throwing out their arms when a bus stops suddenly.

## Why it exists
Fixed animation cannot fully predict where impacts or uneven surfaces will put the limbs. Unpowered physics responds to impacts but cannot actively brace, balance, or recover.

## Where the name comes from
Wikipedia says the name ragdoll comes from simulated bodies with little or no joint stiffness, which collapse like a toy rag doll. Active describes adding animation or joint forces so the body does not go limp. The history of the combined phrase is undocumented in the source.

## When prompting AI
Name the driven joints, target poses, force limits, and what counts as a successful recovery. Include impacts from more than one direction.
