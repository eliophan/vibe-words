---
term: "game feel"
slug: "game-feel"
fields: ["game-design"]
topics: ["controls", "feedback"]
level: "intermediate"
short_definition: "The immediate sensation of controlling a game and seeing, hearing, or feeling its response."
example_prompt: "Tune the game feel in DashController.cs. Keep dash range fixed and test input latency, stop timing, and a 60 ms recovery cue."
vague_phrases: ["make the dash feel responsive", "make movement feel good in the hand"]
ai_mistake: "An AI may add strong camera shake while leaving the dash delayed and the landing hard to read."
related: ["input-buffering", "frame-rate", "playtest"]
sources:
  - title: "Wikipedia, Game feel"
    url: "https://en.wikipedia.org/wiki/Game_feel"
    supports: "Discusses the player's tactile impression and the use of the term in Steve Swink's book Game Feel"
status: reviewed
updated: 2026-12-15
---

## Explanation
A jump can feel crisp when it starts promptly, follows a readable arc, and lands with a clear cue. It is like pressing a well-made switch that moves and clicks exactly when you expect.

## Why it exists
Players learn controls from the link between their input and the response. If timing, movement, and feedback disagree, a working action can still feel hard to predict or control.

## Where the name comes from
Feel describes the player's immediate impression of the interaction. Steve Swink used Game Feel as the title of his book about designing that impression. The source documents that use, while it does not establish a first coinage.

## When prompting AI
Name the interaction and the feeling you want from it. Give the AI numbers for timing or motion and a comparison that can be assessed in play.
