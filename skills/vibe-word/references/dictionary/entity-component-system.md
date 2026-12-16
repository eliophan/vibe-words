---
term: "entity component system"
slug: entity-component-system
aliases: ["ECS", "data-oriented design", "archetype ECS"]
fields: [game-design]
topics: [architecture, performance, game-ai]
level: intermediate
short_definition: "A data-oriented game architecture separating lightweight entity IDs, plain data components (Position, Velocity), and systems that batch-process matching components tightly in memory."
example_prompt: "Structure the bullet-hell simulation with an entity component system (ECS) storing `Position`, `Velocity`, and `Health` in contiguous typed arrays so the movement and collision systems update 10,000 entities without cache misses."
vague_phrases:
  - "deep object-oriented inheritance trees (Enemy -> FlyingEnemy -> BossFlyingEnemy) became impossible to extend"
  - "pack game entity data tightly in memory so thousands of units update fast without CPU cache misses"
  - "compose game objects from plain data components processed by stateless systems"
ai_mistake: "An AI puts behavior methods and cross-object references inside components in an ECS, recreating tangled object-oriented coupling and losing cache locality."
related: [composition-over-inheritance, object-pooling, frame-budget]
sources:
  - title: "Wikipedia — Entity component system"
    url: "https://en.wikipedia.org/wiki/Entity_component_system"
    supports: "Entity component system (ECS) separates identity (entities), pure data (components), and behavior (systems) for flexible composition and cache-friendly data-oriented processing."
updated: 2026-12-16
---

## Explanation
Entity Component System (ECS) breaks game objects into three clean pieces: **Entities** (just numeric IDs), **Components** (pure data structs like `Position`, `Velocity`, `Health` with no methods), and **Systems** (functions that loop over every entity owning a specific set of components, like `MovementSystem` updating every entity with `Position + Velocity`). Storing identical components side-by-side in contiguous memory lets the CPU blast through thousands of units per millisecond. Think of a spreadsheet where each row is an entity ID, each column is a component, and each system scans only the two columns it cares about.

## Why it exists
Deep class inheritance hierarchies break down when a game needs hybrid objects (like a destructible, flying, healing turret), and scattered heap objects cause constant CPU cache misses at high entity counts.

## Where the name comes from
Named directly after its three building blocks: *Entity*, *Component*, and *System*.

## When prompting AI
Keep components strictly plain data (no methods or heavy nested object graphs), organize systems in an explicit execution order (Input → Physics → Combat → Render), and use ECS where you have high entity counts or complex composition rather than forcing it onto tiny UI menus.
