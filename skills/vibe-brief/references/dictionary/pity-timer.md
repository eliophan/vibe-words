---
term: "pity timer"
slug: "pity-timer"
fields: ["game-design"]
topics: ["rewards", "progression"]
level: "intermediate"
short_definition: "A reward rule that improves the odds or grants a guarantee after enough unsuccessful attempts."
example_prompt: "Add a pity timer in BannerRoll.cs that guarantees a rare result on the 50th eligible pull and resets when a rare result drops."
vague_phrases: ["guarantee a rare drop eventually", "increase the odds after a bad streak"]
ai_mistake: "An AI may reset the failure count each session or count pulls from an unrelated reward pool."
related: ["variable-ratio-rewards", "economy-sink"]
sources:
  - title: "Wikipedia, Loot box"
    url: "https://en.wikipedia.org/wiki/Loot_box"
    supports: "Describes pity timers that increase the chance of a rare item after unsuccessful pulls"
  - title: "Wikipedia, Glossary of video game terms"
    url: "https://en.wikipedia.org/wiki/Glossary_of_video_game_terms"
    supports: "Describes pity pulls, which guarantee a high-quality item after too many unsuccessful pulls in gacha games"
status: reviewed
updated: 2026-12-15
---

## Explanation
The game counts attempts since the last rare reward and uses that count to help end a dry spell. It is like a shop giving a stamp each visit until a free item becomes due.

## Why it exists
Independent rolls can produce much longer losing streaks than players expect from the advertised average. Counting failures lets the design bound the wait or make the longest streaks less common.

## Where the name comes from
Pity suggests relief after bad luck. Timer refers to tracking progress toward relief, commonly by counting attempts. The history of the phrase is undocumented in the source.

## When prompting AI
Define eligible attempts, the reset event, persistence, and the guaranteed threshold if there is one. Ask the AI to test the pull immediately before the threshold too.
