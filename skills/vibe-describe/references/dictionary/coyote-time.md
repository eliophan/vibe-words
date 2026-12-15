---
term: coyote time
slug: coyote-time
fields: [game-design]
topics: [platformer-feel]
level: beginner
short_definition: A short grace period that still lets a player jump just after running off the edge of a platform.
example_prompt: "Add coyote time to the player controller: allow a jump for 100 ms after leaving the ground, and make the value easy to tune."
vague_phrases:
  - jumping feels unfair
  - I pressed jump but it didn't jump
  - make the controls more forgiving
ai_mistake: Asked to make jumping "feel better", an AI may change gravity or jump height, which does not fix jumps that are ignored at the edge.
english_example: "Players stopped complaining about missed jumps after we added six frames of coyote time."
sources:
  - title: "Wikipedia: Coyote time (glossary of video game terms)"
    url: "https://en.wikipedia.org/wiki/Coyote_time"
    supports: "definition; name from Wile E. Coyote; lasts a few frames; used in platform games"
  - title: "Matt Thorson: Celeste & Forgiveness"
    url: "https://www.mattmakesgames.com/articles/celeste_and_forgiveness/index.html"
    supports: "a grace period after leaving a ledge; distinct from jump buffering"
status: reviewed
updated: 2026-12-15
---

## Explanation
In a platform game, you run toward a gap and press jump at the very last moment.
Without help, your character may already be one pixel past the edge and fall instead of jumping.
Coyote time keeps the jump working for a few frames after you leave the ground, so last-moment jumps feel fair.
It is like a door that stays unlocked for a moment after closing time.

## Why it exists
People react late, and screens and controllers add small delays.
At the edge, the gap between "I pressed in time" and "the game says I was too late" can be a few frames.
Strict, frame-perfect rules feel broken to players even when they are technically correct.
A small invisible margin makes the game match what the player believes happened.

## Where the name comes from
It is named after the Looney Tunes character Wile E. Coyote, who often runs off a cliff, hangs in the air for a moment, and only then falls.

## When prompting AI
Say "coyote time" and give a duration in milliseconds or frames.
It pairs well with "input buffering", which remembers a jump pressed slightly before landing.
