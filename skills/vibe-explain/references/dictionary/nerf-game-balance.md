---
term: "nerf"
slug: "nerf-game-balance"
sense: "game balance"
fields: ["game-design"]
topics: ["balance", "combat"]
level: "beginner"
short_definition: "To reduce the effectiveness of a game item, character, move, or mechanic."
example_prompt: "Nerf the BurstRifle in Weapons.json by raising its reload time from 1.6 to 2.1 seconds. Keep the three-shot burst and test damage per minute."
vague_phrases: ["make this weapon weaker", "bring the strongest move down"]
ai_mistake: "An AI may cut damage even when the problem is that players can fire too often without an opening for opponents."
related: ["degenerate-strategy"]
sources:
  - title: "Wiktionary, nerf"
    url: "https://en.wiktionary.org/wiki/nerf"
    supports: "Defines reducing effectiveness in games and traces the image to the Nerf toy brand"
status: reviewed
updated: 2026-12-15
---

## Explanation
A designer can make a weapon less powerful by cutting its reach or slowing its reload. It is like swapping a tournament dart for a softer practice dart that carries less force.

## Why it exists
One option may shut out others because its advantages have too little cost. Weakening a specific property can restore choices and give opponents time to respond.

## Where the name comes from
The game verb borrows the Nerf toy brand. The comparison is to replacing a dangerous weapon with its softer toy version.

## When prompting AI
Name the problematic behavior, which property can change, and the identity the option should keep. Ask for a matchup test and a measurable target.
