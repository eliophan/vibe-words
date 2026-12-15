---
term: "optical center"
slug: optical-center
aliases: ["optical centering"]
fields: ["frontend-ui"]
topics: ["visual-design", "balance"]
level: intermediate
short_definition: "The point where a layout looks centred to the eye, which is often not the exact mathematical middle."
example_prompt: "The play icon looks off-centre in the 48px circle button: nudge it by optical center, a few pixels right, instead of using exact geometric centering."
vague_phrases:
  - "it is centered but looks wrong"
  - "the icon does not look in the middle"
  - "the logo looks too low in the box"
ai_mistake: "An AI centres with flex and align-items: center and calls it done. A triangle or a shape with uneven weight still looks shifted, so the user has to keep asking for tiny nudges."
related: ["visual-weight", "alignment-layout"]
sources:
  - title: "Wikipedia: Visual weight"
    url: "https://en.wikipedia.org/wiki/Visual_weight"
    supports: "visual weight affects the balance of an image"
status: reviewed
updated: 2026-12-15
---

## Explanation
Geometric centre is the exact middle of a box. Optical centre is where the thing looks centred to a person.
A right-pointing play triangle has more area on the left side of its box, so it may look better nudged right.
Think of balancing a loaded tray: you move your hand toward the heavier side until it feels steady.

## Why it exists
Maths measures the box, the eye measures the weight. When they disagree, the eye wins, and the result looks wrong even though the numbers are correct.
Without this idea, people argue about "it is centred in the code" while users see a crooked layout.

## Where the name comes from
The sources used here do not document where the phrase "optical center" for design comes from. The parts are plain: "optical" means as seen by the eye, and "center" is the middle.

## When prompting AI
Say which element looks off and by how much ("looks 2px too far left"). Ask for an optical adjustment with a small offset and keep the flex centring as the base.
