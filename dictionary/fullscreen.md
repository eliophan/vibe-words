---
term: "full-screen"
slug: fullscreen
aliases: ["fullscreen", "full screen mode", "immersive mode"]
fields: ["frontend-ui", "game-design"]
topics: ["layout", "browser-apis"]
level: beginner
short_definition: "A mode where one element or app uses the whole screen and hides the browser or system interface."
example_prompt: "Add a fullscreen button to the video player in Player.tsx using element.requestFullscreen(). Exit on Escape, swap the icon while active, and keep the controls visible on mouse move."
vague_phrases:
  - "make the video fill the whole screen"
  - "hide everything except the game"
ai_mistake: "An AI may resize the element to 100vw and 100vh instead of using fullscreen, so the browser toolbar and tabs stay visible."
related: ["max-width", "safe-area", "aspect-ratio"]
sources:
  - title: "MDN: Fullscreen API"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API"
    supports: "The Fullscreen API presents an element and its descendants using the user's entire screen, removing all browser interface and other applications until fullscreen is shut off."
status: reviewed
updated: 2026-12-15
---

## Explanation
At the cinema, the room goes dark and the screen is all you see. Fullscreen does that for an element: the page element takes the whole display, and tabs, toolbars and other apps disappear.

## Why it exists
Video, games and slides need every pixel, and surrounding interface distracts. A web page can fill its own window, but not the whole screen, without the browser's help. The Fullscreen API lets a page ask for it, and the browser keeps control so users can always leave.

## Where the name comes from
The words say what it does: the content fills the full screen. MDN names the browser feature the Fullscreen API. The sources listed here do not document who first used the term.

## When prompting AI
State which element goes fullscreen and who triggers it. Browsers require a user action such as a click. Ask for an exit path (Escape key and a visible button) and for the layout to adapt while active.
