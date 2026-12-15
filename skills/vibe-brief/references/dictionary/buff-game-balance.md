---
term: "buff"
slug: "buff-game-balance"
sense: "game balance"
fields: ["game-design"]
topics: ["balance", "combat"]
level: "beginner"
short_definition: "To increase the effectiveness of a game item, character, move, or mechanic."
example_prompt: "Buff the Shortbow in Weapons.json by cutting draw time from 0.8 to 0.65 seconds. Check that damage stays unchanged."
vague_phrases: ["make this item stronger", "give this weak move more use"]
ai_mistake: "An AI may add damage when the move's slow startup is the reason players avoid it."
related: ["degenerate-strategy"]
sources:
  - title: "Wiktionary, buff"
    url: "https://en.wiktionary.org/wiki/buff"
    supports: "Documents the game verb meaning to make a character or item stronger"
status: reviewed
updated: 2026-12-15
---

## Explanation
A designer can make a rarely chosen move more useful by shortening its delay. Think of tuning up a bike so it responds more quickly when you pedal.

## Why it exists
An option may have a useful role in theory but demand too much time or effort to earn its reward. Improving the limiting property can give players a reason to choose it.

## Where the name comes from
In game balance, buff means to make an option stronger. The ordinary adjective buff suggests a muscular build. The source documents both meanings, while a historical link between them is undocumented there.

## When prompting AI
Give the AI the underperforming situation, the parameter to improve, and the tradeoff that should remain. Ask whether the new numbers preserve room for other options.
