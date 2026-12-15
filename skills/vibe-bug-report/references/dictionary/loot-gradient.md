---
term: "loot gradient"
slug: "loot-gradient"
fields: ["game-design"]
topics: ["game-economy", "rewards"]
level: "intermediate"
short_definition: "A planned rise in the value or rarity of rewards as players progress farther or take on greater challenges."
example_prompt: "Set a loot gradient in VaultLoot.json. Give the entry mostly common gear and increase the chance of rare gear at each of the three deeper checkpoints."
vague_phrases: ["put better loot deeper in the level", "make rewards increase with the challenge"]
ai_mistake: "An AI may put the same reward table in every room, so there is little reason to enter the riskier part of the level."
related: ["variable-ratio-rewards", "pity-timer", "economy-sink"]
sources:
  - title: "Observer Games, Bastion Arc Raiders: Defensive Structure and Design"
    url: "https://www.observer.games/2026/09/26/bastion-arc-raiders/"
    supports: "Applies the term loot gradient to higher-tier rewards deeper inside a structure"
  - title: "Warcraft Wiki, Quality"
    url: "https://warcraft.wiki.gg/wiki/Quality"
    supports: "Illustrates how rarity tiers can correspond to a higher number of stat bonuses"
status: reviewed
updated: 2026-12-15
---

## Explanation
A guarded vault can offer routine supplies in its outer rooms and rarer equipment near its core. It is like a scavenger hunt that gives more valuable prizes for clues that take longer to solve.

## Why it exists
Extra time and risk need a reason. If easy areas offer the same rewards as hard ones, players can earn just as much by repeating the quickest route.

## Where the name comes from
Loot means items players collect. Gradient describes the stepwise rise in reward value across areas or tiers. The source shows that usage, while the history of the phrase is undocumented there.

## When prompting AI
Name the progression axis, the reward tiers, and the expected value at each step. Specify whether rarity changes power, utility, or only appearance.
