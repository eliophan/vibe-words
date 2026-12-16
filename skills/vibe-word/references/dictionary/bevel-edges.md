---
term: "bevel edges"
slug: bevel-edges
aliases: ["bevel", "chamfer edges", "weighted normals", "smoothing groups"]
fields: [game-design, ai-image-video]
topics: [geometry, materials, 3d-graphics]
level: beginner
short_definition: "Slanting or rounding sharp 90-degree 3D mesh corners so edges catch realistic specular highlights instead of looking razor-sharp and artificial."
example_prompt: "Add a 4mm bevel to the sharp 90-degree edges of the metal crate and apply face-weighted normals so every corner catches a clean specular highlight without baking a high-poly normal map."
vague_phrases:
  - "3D boxes and walls look fake and CG because every corner is razor-sharp"
  - "round off sharp 90-degree corners slightly so they catch light glints"
  - "smooth shading looks blotchy across flat panels next to beveled corners"
ai_mistake: "An AI generates raw 90-degree box primitives with zero bevels, leaving edges invisible against similar backgrounds and making hard-surface props look unmistakably CG."
related: [specular-highlight, normal-map, pbr]
sources:
  - title: "Wikipedia — Bevel"
    url: "https://en.wikipedia.org/wiki/Bevel"
    supports: "A bevel is a slanted or angled transition between two perpendicular faces rather than a sharp 90-degree edge."
updated: 2026-12-16
---

## Explanation
Beveling (or chamfering) replaces a mathematically razor-sharp 90-degree edge on a 3D model with a narrow angled or curved strip of faces. Paired with face-weighted normals—which keep flat faces perfectly flat while bending shading across the tiny bevel—every crate, doorframe, and metal panel catches a subtle bright glint along its corners just like real manufactured objects. Think of running sandpaper lightly over the sharp edge of a cut wooden board: even a 2-millimeter chamfer immediately catches room light and defines the board's shape.

## Why it exists
Almost nothing in the real world has an infinitely sharp 90-degree corner; even machined steel has a tiny radius that reflects light. Unbeveled 3D primitives lack edge highlights, causing flat surfaces to visually bleed together and scream "low-effort CG."

## Where the name comes from
Borrowed from woodworking and machining, where a bevel or chamfer is a sloped cut along an edge.

## When prompting AI
Give a physical bevel width (for example, 2–5 mm for metal props or 1 cm for concrete) and ask for face-weighted normals (or clean smoothing groups) so flat panels stay crisp without shading gradients.
