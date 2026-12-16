---
term: "quadtree"
slug: quadtree
aliases: ["octree", "spatial tree"]
fields: [game-design]
topics: [performance, physics, algorithms]
level: intermediate
short_definition: "A recursive tree splitting a 2D region into four quadrants (or eight octants in 3D) wherever objects cluster densely, speeding up spatial queries."
example_prompt: "Index the uneven open-world map's static props and trigger zones in a quadtree (max 8 items per leaf, max depth 7) so frustum and radius queries skip empty expanses instantly."
vague_phrases:
  - "objects are clustered tightly in cities with huge empty deserts in between, making a fixed grid wasteful"
  - "recursively split a 2D map into four sub-boxes for fast range and collision queries"
  - "3D octree or 2D quadtree for sparse worlds with varying object sizes"
ai_mistake: "An AI omits a max-depth cap on a quadtree, causing infinite recursion when two objects sit at the exact same `(x, y)` coordinate."
related: [spatial-hashing, bvh, frustum-culling]
sources:
  - title: "Wikipedia — Quadtree"
    url: "https://en.wikipedia.org/wiki/Quadtree"
    supports: "A quadtree recursively partitions a 2D space into four quadrants per internal node (analogous to an octree in 3D) to accelerate spatial indexing and queries."
updated: 2026-12-16
---

## Explanation
A quadtree starts with one bounding box covering the whole 2D map; whenever a box holds more than a set capacity of objects (say 8), it splits into four equal quadrants (NW, NE, SW, SE), repeating recursively where crowds gather while leaving empty oceans as a single unsplit node. Its 3D counterpart splits cubes into eight octants (an **octree**). Think of zooming into a map folder: empty desert takes one big map sheet, while a dense downtown splits into four detailed neighborhood sheets.

## Why it exists
Fixed-size grids waste memory on empty space and choke when objects vary wildly in size or cluster tightly in one corner of a huge world. Quadtrees adapt resolution automatically to where objects actually live.

## Where the name comes from
Quad means four (four child quadrants per split node) arranged in a tree hierarchy.

## When prompting AI
Always include both a node capacity limit and a maximum tree depth (preventing infinite splits on stacked coordinates), and consider a spatial hash instead if almost all objects are similar in size and move every frame.
