---
term: tilemap
slug: tilemap
aliases: [tile map]
fields: [game-design]
topics: [level-design, rendering]
level: beginner
short_definition: A level layout made by placing reusable tiles in the cells of a grid.
example_prompt: "Build Room01 as a tilemap with 16-by-16 pixel cells. Put the walls and floor on a solid layer and vines on a decoration layer. Verify that the player stops at walls and passes through vines."
vague_phrases: ["make a bigger level from this tiles image", "lay out the room like a grid"]
ai_mistake: An AI may place every wall as a separate object, making it slow to change the room layout or replace repeated art.
related: [sprite-graphics, collision-detection, spawn-point]
sources:
  - title: "Godot: Using TileMaps"
    url: "https://docs.godotengine.org/en/stable/tutorials/2d/using_tilemaps.html"
    supports: "Defines a tilemap as a grid of tiles, explains painting a layout and reusing tilesets, and describes layers and tile collision."
status: reviewed
updated: 2026-12-15
---

## Explanation
A tilemap records which tile goes in each cell of a level. It is like planning a mosaic on graph paper. The tileset supplies the pieces, and the tilemap records where you put them.

## Why it exists
Levels often repeat the same floor, wall, and edge shapes. As a level grows, placing and lining up each piece as a separate object takes more work. A grid makes those pieces easy to reuse and gives neighboring cells a predictable position.

## Where the name comes from
A tile is one reusable piece and a map is the layout of those pieces. The source documents how the pieces form a grid. The history of the name is undocumented in that source.

## When prompting AI
Give the tile size, tileset, and layer names. Say which layers or tiles have collision and which are decoration. Specify how the level should be edited, such as in Godot's tile editor.
