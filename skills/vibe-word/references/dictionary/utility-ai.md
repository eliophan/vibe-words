---
term: "utility AI"
slug: utility-ai
aliases: ["utility system", "utility-based AI", "response curve AI"]
fields: [game-design]
topics: [game-ai, architecture]
level: intermediate
short_definition: "Scoring every candidate NPC action continuously from 0 to 1 using weighted response curves—such as hunger, distance, and threat—so characters pick nuanced, organic choices."
example_prompt: "Build the survival-game villager brain with utility AI scoring Eat, Sleep, GatherWood, and FleeThreat on 0–1 response curves, adding a small 15% hysteresis bonus to the current action so NPCs never thrash back and forth."
vague_phrases:
  - "NPCs in a sim or strategy game feel robotic because they follow rigid binary if/else thresholds"
  - "score multiple competing needs like health, ammo, distance, and cover to pick the smartest action"
  - "prevent AI characters from rapidly oscillating between two nearly equal choices"
ai_mistake: "An AI picks the strictly highest-scoring action every tick without inertia/hysteresis, causing NPCs to twitch endlessly between two tied options."
related: [behavior-tree, state-machine, navmesh]
sources:
  - title: "Wikipedia — Artificial intelligence in video games"
    url: "https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games"
    supports: "Utility systems evaluate candidate actions with continuous numerical scores to produce flexible, context-sensitive game AI decision-making."
updated: 2026-12-16
---

## Explanation
Utility AI evaluates every action an NPC could take—Eat, Heal, Reload, Take Cover, Flank—by passing normalized world inputs (health %, ammo %, distance to threat) through smooth response curves and multiplying them into a single 0-to-1 utility score, then choosing the top-scoring action (or a weighted pick among the top few). Think of deciding whether to grab lunch right now: you do not follow a rigid rule like "only eat at 12:00"; you weigh hunger, meeting time, and how close the café is together.

## Why it exists
Rigid rule trees feel mechanical in life sims, strategy games, and open-world ecosystems where dozens of competing needs overlap. Continuous scoring produces emergent, believable behavior and makes balancing as simple as tuning a curve.

## Where the name comes from
Borrowed from economics and decision theory, where *utility* measures the relative desirability of each available choice.

## When prompting AI
Ask for normalized `0..1` considerations with clear curve shapes (linear, quadratic, logistic), add action inertia/hysteresis (a small bonus to keep finishing the active task) so NPCs never oscillate, and include a debug overlay printing live action scores.
