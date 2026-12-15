---
term: "drift forgiveness"
slug: "drift-forgiveness"
fields: ["game-design"]
topics: ["driving", "controls"]
level: "intermediate"
short_definition: "How much steering or throttle error a game lets players recover from while sliding through a turn."
example_prompt: "Tune drift forgiveness in DriftController.cs so a player can recover from 10 degrees of extra yaw within 300 ms using countersteer."
vague_phrases: ["make a drift easier to save", "let small steering mistakes slide"]
ai_mistake: "An AI may add enough grip to end the slide whenever the driver makes a small correction."
related: ["weight-transfer", "game-feel"]
sources:
  - title: "Electronic Arts, Need for Speed Unbound Vol. 7 Drift and Drag Update"
    url: "https://www.ea.com/games/need-for-speed/need-for-speed-unbound/news/vol7-drift-and-drag-update"
    supports: "Announces an overhauled drift handling model meant to give players more control in a drift; the page does not use the phrase drift forgiveness"
status: reviewed
updated: 2026-12-15
---

## Explanation
A drift can remain controllable when a player turns a little too far or releases the throttle late. It is like carrying a tray that leaves you room to steady it after it tilts.

## Why it exists
A drift operates near a loss of grip, where a small input error can quickly grow into a spin. A game can widen the recovery window so the player has time to steer back.

## Where the name comes from
Drift is the slide being controlled. Forgiveness means the handling tolerates mistakes while the slide is underway. The cited source does not use this phrase; it is a plain description, not an established term with a documented history.

## When prompting AI
Specify how recovery should feel, the yaw or slip-angle range, and the inputs that can recover a slide. Test that a large mistake still produces a spin.
