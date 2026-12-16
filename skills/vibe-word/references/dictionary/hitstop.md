---
term: "hitstop"
slug: hitstop
aliases: ["hit stop", "hit freeze", "impact freeze", "hit pause"]
fields: [game-design]
topics: [game-feel, animation, combat]
level: beginner
short_definition: "Pausing animation for a tiny fraction of a second (30–100 ms) on impact so heavy melee blows and explosions feel weighty and decisive."
example_prompt: "Add a 60ms hitstop on heavy sword impacts that freezes only the attacker and struck enemy's animations while keeping camera shake, sparks, and audio running so hits feel weighty without stalling the whole game."
vague_phrases:
  - "sword swings and punches pass through enemies feeling floaty and weightless"
  - "briefly freeze the action for a few frames when a heavy attack connects"
  - "make melee combat impacts feel crunchy and punchy"
ai_mistake: "An AI pauses the entire game loop (freezing camera shake, hit sparks, and player input buffering) or holds the freeze for half a second, making combat feel like lag."
related: [screen-shake, squash-and-stretch, input-buffering, hit-confirmation-shooter]
sources:
  - title: "Wikipedia — Game feel"
    url: "https://en.wikipedia.org/wiki/Game_feel"
    supports: "Tactile game feel relies on responsive audiovisual and timing feedback during interactions to convey physical weight and impact."
updated: 2026-12-16
---

## Explanation
Hitstop freezes character animations (or the struck targets) for 2 to 6 frames (~30–100 milliseconds) at the exact moment a punch, blade, or heavy projectile connects, while impact sparks, sound effects, and micro-shake keep playing. That tiny beat lets the player's eye register the collision and sells raw physical force. Think of a comic-book impact frame held for a blink of an eye before the villain flies backward.

## Why it exists
Without a brief impact pause, weapons slice straight through enemies at constant velocity, making steel swords feel like waving a laser pointer through smoke. Hitstop communicates mass, force, and hit confirmation instantaneously.

## Where the name comes from
Literally stopping motion briefly on a hit—a term popularized by fighting and action game developers.

## When prompting AI
Give exact durations scaled by attack weight (for example, 30ms for light hits, 80ms for heavy finishers, 0ms for rapid ticks), freeze only the involved characters rather than global time (especially in multiplayer), and keep input buffering active during the freeze so follow-up combos still register.
