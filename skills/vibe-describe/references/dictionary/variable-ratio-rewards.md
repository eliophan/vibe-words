---
term: "variable ratio rewards"
slug: "variable-ratio-rewards"
fields: ["game-design"]
topics: ["rewards", "progression"]
level: "intermediate"
short_definition: "Rewards granted after a changing number of eligible actions, with no fixed count required for the next reward."
example_prompt: "Implement variable ratio rewards in Drops.cs with a 10% roll per eligible win. Use seeded randomness to test the distribution."
vague_phrases: ["reward players after a random number of wins", "make it unpredictable which attempt pays out"]
ai_mistake: "An AI may give the reward every tenth win because it mistakes an average for a fixed interval."
related: ["pity-timer", "economy-sink"]
sources:
  - title: "OpenStax, Operant Conditioning"
    url: "https://openstax.org/books/psychology-2e/pages/6-3-operant-conditioning"
    supports: "Defines a variable-ratio schedule as reinforcement after a changing number of responses"
status: reviewed
updated: 2026-12-15
---

## Explanation
A random drop can arrive on the first clear or after many clears. It is like finding a good card in a pack after opening an unpredictable number of packs.

## Why it exists
A fixed count lets players predict the exact payout and gives repeat attempts a regular pattern. A variable count makes each eligible attempt uncertain even when the expected reward frequency is known.

## Where the name comes from
Ratio refers to the count of responses per reward. Variable means that count changes between rewards. OpenStax documents the name and the distinction from time-based schedules.

## When prompting AI
State which actions count, how odds are drawn, and whether any guarantee changes the rules after a long dry spell.
