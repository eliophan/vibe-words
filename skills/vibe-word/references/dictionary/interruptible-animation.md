---
term: "interruptible animation"
slug: interruptible-animation
aliases: ["interruptible motion", "redirectable animation"]
fields: ["frontend-ui"]
topics: ["animation", "interaction"]
level: advanced
short_definition: "An animation that can be stopped, reversed or redirected at any moment by the user, without jumping or waiting."
example_prompt: "Make the sidebar open and close an interruptible animation: if the user clicks again mid-way, reverse from the current position instead of finishing first or jumping to the end."
vague_phrases:
  - "it glitches if I click twice"
  - "the animation has to finish before I can do anything"
  - "it jumps when I change my mind"
ai_mistake: "An AI starts a fixed animation and ignores input until it ends. Or it restarts from the beginning, so the element snaps to its start position and then moves again."
related: ["spring-animation", "duration-animation"]
sources:
  - title: "MDN Web Docs: Animation.reverse()"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Animation/reverse"
    supports: "reverses the playback direction of a running animation"
  - title: "web.dev: Measure performance with the RAIL model"
    url: "https://web.dev/articles/rail"
    supports: "responses within 100ms feel immediate"
  - title: "MDN Web Docs: Using CSS transitions"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions"
    supports: "transitions are state-based"
status: reviewed
updated: 2026-12-15
---

## Explanation
An interruptible animation reacts to new input while it is still moving. If the user changes their mind, it continues from where it is now.
It is like steering a boat: you can turn at any time, you do not wait for the boat to reach the dock first.

## Why it exists
Animations take time, and users act in that time. If the interface locks until the end, it feels slow. If it restarts from the start, it looks broken.
If the animation ignores a changed target, the user has to wait or watch the element jump. Start the new motion from the current displayed value. For a gesture-driven spring, carry over the current velocity when you want the motion to feel continuous.
web.dev says responding to user action within 100 ms feels immediate, so waiting for a 300 ms animation to end is noticeable.

## Where the name comes from
The history of the phrase is not documented in the sources used here. It means an animation that can be interrupted.
MDN documents the Web Animations method reverse(), which reverses the playback direction, one practical tool for this behaviour.

## When prompting AI
Say what should happen on a second click or new gesture ("reverse from the current position"). Ask for transitions based on state, or springs, and test fast double-clicks.
