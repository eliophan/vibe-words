---
term: "systemic interactions"
slug: "systemic-interactions"
fields: ["game-design"]
topics: ["simulation", "emergence"]
level: "intermediate"
short_definition: "Effects that arise when reusable game rules act on the same objects or on one another."
example_prompt: "Add systemic interactions in WorldRules.gd so fire dries wet wood and ignites dry wood. Test wood near each existing heat source."
vague_phrases: ["let different game rules work together", "make fire react to materials everywhere"]
ai_mistake: "An AI may hard-code one scripted campfire and leave every other heat source unable to interact with wood."
related: ["procedural-generation", "active-ragdolls"]
sources:
  - title: "Wikipedia, Emergent gameplay"
    url: "https://en.wikipedia.org/wiki/Emergent_gameplay"
    supports: "Explains how combinations of game systems create effects and play possibilities"
status: reviewed
updated: 2026-12-15
---

## Explanation
The same water rule can extinguish a torch or soak a wooden crate. It is like a baking-soda and vinegar reaction that works in any bowl that can hold the ingredients.

## Why it exists
One-off scripts require designers to predict every combination a player might try. Shared properties and rules let many combinations work and give players a basis for predicting the result.

## Where the name comes from
Systemic means arising from systems. Interactions are the effects those systems have on each other. The history of the combined phrase is undocumented in the source.

## When prompting AI
Name the shared rules, their order, and a few combinations that should emerge. Ask the AI to exercise combinations the original scene did not need.
