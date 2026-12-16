---
term: "navmesh"
slug: navmesh
aliases: ["navigation mesh", "navmesh agent", "off-mesh link"]
fields: [game-design]
topics: [game-ai, pathfinding, 3d-graphics]
level: beginner
short_definition: "A simplified polygon surface covering walkable floors, ramps, and bridges in a 3D level so AI characters can compute smooth, obstacle-free paths."
example_prompt: "Bake a navmesh for the multi-story warehouse using agent radius 0.4m, max slope 42 degrees, and off-mesh links on ladders so guards patrol smoothly around crates and up stairs."
vague_phrases:
  - "AI enemies walk straight into walls or get stuck on furniture corners"
  - "define which floors, stairs, and bridges NPCs are allowed to walk across in a 3D level"
  - "let AI jump across gaps or climb ladders between disconnected walkable areas"
ai_mistake: "An AI runs a slow 3D grid search over raw scene triangles or forgets to set agent radius clearance, causing NPCs to clip half-inside walls."
related: [a-star-pathfinding, behavior-tree, steering-behaviors]
sources:
  - title: "Wikipedia — Navigation mesh"
    url: "https://en.wikipedia.org/wiki/Navigation_mesh"
    supports: "A navigation mesh (navmesh) is a convex-polygon data structure representing walkable surfaces in complex 3D spaces for efficient AI pathfinding."
updated: 2026-12-16
---

## Explanation
A navmesh (navigation mesh) is an invisible layer of convex polygons draped over every walkable floor, ramp, and doorway in a 3D world—already shrunk inward by the character's shoulder radius so AI agents never brush into walls. Pathfinding runs A* across a few hundred navmesh polygons instead of millions of visual triangles, and special off-mesh links tell agents where they can jump gaps, vault fences, or climb ladders. Think of painting safe green walking lanes across a factory floor so every robot immediately knows where it can and cannot roll.

## Why it exists
Raw 3D level geometry contains millions of decorative triangles (pebbles, molding, chair legs) that make direct pathfinding impossibly slow and error-prone. A simplified convex polygon graph gives fast, smooth, natural routes in 3D space.

## Where the name comes from
Short for *navigation mesh*—a simplified 3D polygon mesh built specifically for AI navigation.

## When prompting AI
Specify agent radius, height, max climbable step height, and max slope angle, and ask for dynamic navmesh obstacles (carving) whenever doors, destructible barricades, or moving vehicles can block paths at runtime.
