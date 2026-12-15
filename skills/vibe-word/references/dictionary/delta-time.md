---
term: delta time
slug: delta-time
aliases: [frame delta]
fields: [game-design]
topics: [timing, movement]
level: beginner
short_definition: The time that elapsed between two updates of a game or simulation.
example_prompt: "Use delta time in player.js. Apply 180 pixels per second times elapsed seconds each update. In an empty scene, one second of rightward input should move 180 pixels at both 30 and 60 FPS."
vague_phrases: ["keep movement speed the same on every screen", "fix the character moving faster on my laptop"]
ai_mistake: An AI may move the player by three pixels per frame, making the player travel twice as far per second at 60 FPS as at 30 FPS.
related: [game-loop, frame-rate]
sources:
  - title: "Unity Scripting API: Time.deltaTime"
    url: "https://docs.unity3d.com/ScriptReference/Time-deltaTime.html"
    supports: "Defines the frame interval in seconds and describes the fixed-step value for physics updates."
  - title: "Godot: Idle and Physics Processing"
    url: "https://docs.godotengine.org/en/stable/tutorials/scripting/idle_and_physics_processing.html"
    supports: "Explains elapsed seconds between process calls and using the value for frame-rate-independent calculations."
  - title: "Wikipedia: Delta (letter)"
    url: "https://en.wikipedia.org/wiki/Delta_(letter)"
    supports: "Documents capital delta as notation for change or a difference in a quantity."
status: reviewed
updated: 2026-12-15
---

## Explanation
Delta time tells an update how much time it needs to account for. An object moving at 120 pixels per second covers two pixels in one sixtieth of a second. It is like working out how far you walked from your speed and the time you had to walk.

## Why it exists
Frame intervals vary with the display and the work a game does. Adding the same distance on every frame makes movement depend on how many frames the device can draw. Scaling a speed by elapsed time gives each update the distance appropriate to its duration.

## Where the name comes from
In mathematics, delta commonly marks a change or difference. Delta time is the difference between two times. The sources document this usage. The history of the gaming phrase is undocumented in them.

## When prompting AI
Give speeds in units per second and name the unit of the engine's delta value. Ask for the same travel distance over a fixed time at two different frame rates. When the physics API already takes a velocity, ask the AI to follow that API's units.
