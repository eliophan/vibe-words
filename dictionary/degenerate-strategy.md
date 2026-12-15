---
term: "degenerate strategy"
slug: "degenerate-strategy"
fields: ["game-design"]
topics: ["balance", "competitive-design"]
level: "intermediate"
short_definition: "A tactic so effective or repeatable that it crowds out most meaningful alternatives."
example_prompt: "Look for a degenerate strategy in ArenaRules.cs. Check whether repeated shield bashes can win without giving a defender time to act."
vague_phrases: ["find the one move that makes all others useless", "check for a boring guaranteed way to win"]
ai_mistake: "An AI may weaken the most popular move even when opponents have several practical counters."
related: ["nerf-game-balance", "buff-game-balance", "playtest"]
sources:
  - title: "David Sirlin, Playing to Win"
    url: "https://www.sirlin.net/articles/playing-to-win"
    supports: "Discusses overpowered tactics and how a degenerate game makes other choices ineffective"
status: reviewed
updated: 2026-12-15
---

## Explanation
One move can be so safe and rewarding that players repeat it to win. It is like playing a board game where the same opening move always earns more than any other option.

## Why it exists
Players looking to win will repeat what works. If the rules reward one option much more than its counters or alternatives, the range of choices in real matches shrinks.

## Where the name comes from
Degenerate describes a game or tactic that reduces play to fewer meaningful choices. The history of the exact phrase is undocumented in the source.

## When prompting AI
Ask the AI to identify the repeatable tactic, the reward that sustains it, and the available counterplay. Require comparisons across skill levels and matchups.
