---
term: "diegetic UI"
slug: "diegetic-ui"
fields: ["game-design", "frontend-ui"]
topics: ["interface-design", "world-building"]
level: "intermediate"
short_definition: "An interface that presents information through something that exists inside the game's world."
example_prompt: "Design a diegetic UI in SuitDisplay.tscn that shows health on the character's suit and stays readable in a dim room."
vague_phrases: ["show health on the suit", "put the interface inside the game world"]
ai_mistake: "An AI may pin a floating health bar to the actor while the bar still has no place in the fiction."
related: ["silhouette-readability", "hit-confirmation-shooter"]
sources:
  - title: "Wikipedia, Head-up display in video games"
    url: "https://en.wikipedia.org/wiki/Head-up_display_(video_games)"
    supports: "Distinguishes diegetic displays from overlays and gives the example of health shown on a suit in Dead Space"
status: reviewed
updated: 2026-12-15
---

## Explanation
A suit's battery gauge can show remaining power as a device the character wears. Think of reading the speedometer built into the car you are driving.

## Why it exists
An overlay can deliver information but can also draw attention away from a scene. Giving the information a place in the world can keep the player's eyes on what they are doing.

## Where the name comes from
Diegetic describes what belongs to the story world. UI stands for user interface. The source documents its application to game displays, while the history of the combined phrase is undocumented.

## When prompting AI
Say what device carries the information, who can see it, and how it remains legible under real gameplay camera and lighting conditions.
