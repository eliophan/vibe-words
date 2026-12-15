---
term: "encumbrance"
slug: "encumbrance"
sense: "carried load in games"
fields: ["game-design"]
topics: ["inventory", "movement"]
level: "beginner"
short_definition: "A limit or penalty tied to how much a character is carrying."
example_prompt: "Add encumbrance in InventoryWeight.cs. Reduce move speed by 20% above 40 kilograms and restore it as soon as carried weight falls to 40 kilograms."
vague_phrases: ["slow the player down for carrying too much", "add a carry weight limit"]
ai_mistake: "An AI may enforce a fixed slot count even when the game needs weight to determine the penalty."
related: ["economy-sink", "weight-transfer"]
sources:
  - title: "Baldur's Gate 3 Wiki, Encumbered"
    url: "https://bg3.wiki/wiki/Encumbered_(Condition)"
    supports: "Documents a condition caused by carried weight that reduces movement speed and jump distance"
status: reviewed
updated: 2026-12-15
---

## Explanation
A character can move more slowly when their inventory gets heavy. It is like walking uphill with a backpack full of books.

## Why it exists
Without a carried-load cost, a player can take everything without choosing between supplies and loot. A penalty gives capacity an effect even before the inventory reaches a hard limit.

## Where the name comes from
To encumber is to burden. The game uses the word for the burden of carried items and its effects. The history of this game-specific sense is undocumented in the source.

## When prompting AI
Give the AI the load units, thresholds, equipped-item rules, and exact penalties. Ask for checks when picking up, dropping, and loading a saved inventory.
