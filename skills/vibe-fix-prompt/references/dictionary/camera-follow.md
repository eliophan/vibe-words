---
term: camera follow
slug: camera-follow
fields: [game-design]
topics: [camera, level-design]
level: beginner
short_definition: Moving the game's view automatically to keep a target, usually the player, in sight.
example_prompt: "Add camera follow to LevelScene.js. Follow the player horizontally after they leave a 120-pixel-wide center zone, freeze the vertical scroll, and stop at the left and right map edges."
vague_phrases: ["make the screen scroll with the player", "keep the player visible as they run"]
ai_mistake: An AI may center the view on every movement, so the screen bobs during jumps and shows empty space beyond the level.
related: [tilemap, spawn-point, game-feel]
sources:
  - title: "Phaser: Cameras"
    url: "https://docs.phaser.io/phaser/concepts/cameras"
    supports: "Documents automatic scrolling to follow a target, optional dead zones and smoothing, and bounds for camera scrolling."
status: reviewed
updated: 2026-12-15
---

## Explanation
As the player crosses a level, the camera changes which part of the world the screen shows. Think of a camera operator following a runner along a track. The view can move a little behind the target or wait until the target leaves a small area on screen.

## Why it exists
A level can extend beyond the screen, so a fixed view may lose the player. If the view copies every little movement exactly, it can also make the scene hard to read. Following rules let the view show the space the player needs while keeping it steady during smaller movements.

## Where the name comes from
Camera means the view into the world, and follow describes how that view moves with a target. The source documents this wording in Phaser's camera API. The history of the phrase is undocumented in that source.

## When prompting AI
Name the target, which axes the camera follows, the screen area where it can stay still, and the level bounds. Say how the camera should handle a respawn or another sudden move.
