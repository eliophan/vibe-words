---
term: "oneshot protection"
slug: "oneshot-protection"
aliases: ["one-shot protection"]
fields: ["game-design"]
topics: ["combat", "damage"]
level: "intermediate"
short_definition: "A damage rule that prevents a qualifying hit from taking a character from healthy to dead."
example_prompt: "Add oneshot protection in DamageResolver.cs. With at least 90% health, leave 1 HP after one lethal hit and let the next separate hit kill."
vague_phrases: ["stop healthy players dying to one hit", "let a player survive a huge hit once"]
ai_mistake: "An AI may clamp every damaging hit to leave 1 HP, creating permanent invulnerability."
related: ["hitbox", "ai-director"]
sources:
  - title: "Risk of Rain 2 Wiki, Damage"
    url: "https://riskofrain2.wiki.gg/wiki/One-Shot_Protection"
    supports: "Documents a health-threshold rule that stops a single damage instance from killing a healthy character"
status: reviewed
updated: 2026-12-15
---

## Explanation
A heavy hit leaves a qualifying character barely alive, like a safety net catching a climber after one missed hold. A second hit can still finish the character if it arrives before recovery.

## Why it exists
Damage spikes can end a fight before a healthy player can react. Tying protection to a threshold leaves room for a recovery decision while preserving danger once health is low.

## Where the name comes from
One shot means a single hit in this use. Protection describes the rule that limits what that hit can do. The history of the phrase is undocumented in the source.

## When prompting AI
Define the health threshold, shield rules, and what counts as a single hit. Test separate hits that arrive on the same frame.
