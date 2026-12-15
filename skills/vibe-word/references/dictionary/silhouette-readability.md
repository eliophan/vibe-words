---
term: "silhouette readability"
slug: "silhouette-readability"
fields: ["game-design", "ai-image-video"]
topics: ["visual-design", "combat"]
level: "intermediate"
short_definition: "How easily a player recognizes a character or object from its outline alone."
example_prompt: "Improve silhouette readability in Scout.fbx so testers can distinguish Scout from Heavy as black shapes at 40 meters."
vague_phrases: ["make enemies recognizable from far away", "tell characters apart by their outline"]
ai_mistake: "An AI may add detailed textures that disappear at the same viewing distance where the characters look alike."
related: ["sightlines", "visual-weenies"]
sources:
  - title: "Illustrative Rendering in Team Fortress 2"
    url: "https://cdn.cloudflare.steamstatic.com/apps/valve/2007/NPAR07_IllustrativeRenderingInTeamFortress2.pdf"
    supports: "Describes distinctive character silhouettes designed for recognition at different distances and orientations"
status: reviewed
updated: 2026-12-15
---

## Explanation
A player can tell a bulky figure from a thin one even when the lighting hides the details. It is like recognizing a person from their shadow.

## Why it exists
Fine detail and color can disappear with distance, poor lighting, or visual effects. A distinct outline preserves enough information to identify a character before the player has to react.

## Where the name comes from
A silhouette is an outline filled as one shape. Readability here means how easily players can interpret the outline. The history of the phrase is undocumented in the source.

## When prompting AI
Give the AI the characters to distinguish, the viewing distance, and the poses or backgrounds to include in the review.
