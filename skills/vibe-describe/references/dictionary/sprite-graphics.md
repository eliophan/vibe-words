---
term: sprite
slug: sprite-graphics
sense: 2D graphics
fields: [game-design]
topics: [rendering, animation]
level: beginner
short_definition: A 2D graphic drawn as a separate object in a scene, such as a player, enemy, or pickup.
example_prompt: "Create a Phaser sprite for the coin in LevelScene.js. Use the four frames in coin.png at eight frames per second. Collecting one coin should remove only that coin's sprite."
vague_phrases: ["put the character picture in the game", "make the coin spin"]
ai_mistake: An AI may draw coins into the level background, so collecting one requires changing the background image.
related: [tilemap, hitbox]
sources:
  - title: "Phaser: Sprite"
    url: "https://docs.phaser.io/phaser/concepts/gameobjects/sprite"
    supports: "Describes sprites as game objects that display static images or animation frames."
  - title: "Wikipedia: Sprite (computer graphics)"
    url: "https://en.wikipedia.org/wiki/Sprite_(computer_graphics)"
    supports: "Explains the original hardware usage and the image of a spirit floating above a background."
status: reviewed
updated: 2026-12-15
---

## Explanation
A sprite has its own place in a scene and can show a still image or a series of frames. Think of a paper cutout you can slide across a painted backdrop. You can move or replace the cutout while keeping the backdrop intact.

## Why it exists
Players, enemies, and pickups often move or change independently of the scenery and one another. Giving each object its own graphic lets the game update its position, appearance, or visibility as its state changes.

## Where the name comes from
Early graphics hardware placed these objects over the background. The name evokes a sprite, a small spirit that seems to float above it.

## When prompting AI
Name the asset, frame size or atlas keys, animation speed, and where the graphic should be anchored. If the game uses collision, describe the intended hitbox separately from the artwork.
