---
term: "spatial hashing"
slug: spatial-hashing
aliases: ["spatial hash grid", "uniform grid partitioning"]
fields: [game-design]
topics: [performance, physics, algorithms]
level: intermediate
short_definition: "Mapping 2D or 3D coordinates into fixed-size grid cells via a hash table so collision and neighbor lookups check only adjacent cells in near-O(1) time."
example_prompt: "Replace the O(n^2) bullet-vs-enemy collision loop with spatial hashing using a 64px cell size so 2,000 moving projectiles query only their 3x3 neighboring cells each frame."
vague_phrases:
  - "checking every bullet against every enemy slows down exponentially once hundreds spawn"
  - "fast grid lookup to find all nearby enemies or boids within a radius"
  - "simpler, faster alternative to a quadtree for uniformly sized moving objects"
ai_mistake: "An AI loops over every pair of entities (`O(n^2)`) or picks a spatial hash cell size smaller than the largest hitbox without inserting objects into every cell their AABB overlaps."
related: [quadtree, steering-behaviors, bvh, object-pooling]
sources:
  - title: "Wikipedia — Space partitioning"
    url: "https://en.wikipedia.org/wiki/Space_partitioning"
    supports: "Uniform grid / bin space partitioning groups objects by coordinate cells to accelerate nearby collision and range queries."
updated: 2026-12-16
---

## Explanation
Spatial hashing divides an unbounded 2D or 3D world into invisible fixed-size grid squares (`Math.floor(x / cellSize)`), storing each cell's occupants in a hash map. To find every enemy within 50 pixels of a grenade or bullet, you only inspect the 4–9 cells touching that circle instead of looping over every object in the level. Think of sorting contacts by postal ZIP code: to find nearby shops, you only check your own ZIP code and bordering ones instead of calling every store in the country.

## Why it exists
Naive all-pairs collision checks scale as `O(n²)`—2,000 bullets and enemies require 4 million checks per frame. Spatial hashing drops neighbor lookups to constant time with minimal code and almost zero update cost for fast-moving objects.

## Where the name comes from
Spatial means based on 2D/3D space coordinates, and hashing refers to mapping grid cell coordinates `(cx, cy)` to buckets in a hash table.

## When prompting AI
Choose `cellSize` around 1–2× the typical entity diameter (or query radius), insert any larger object into all grid cells its bounding box covers, and reuse cell arrays each frame to avoid garbage-collection spikes.
