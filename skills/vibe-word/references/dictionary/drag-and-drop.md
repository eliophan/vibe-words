---
term: "drag and drop"
slug: drag-and-drop
aliases: ["drag-and-drop", "DnD", "drag n drop"]
fields: ["frontend-ui"]
topics: ["interaction", "pointer-input"]
level: beginner
short_definition: "An interaction where the user grabs an item with a pointer, moves it, and releases it on a target."
example_prompt: "Add drag and drop reordering to the task list in TaskList.tsx: show a drop line between rows while dragging, update the order on drop, and offer Move up and Move down buttons for keyboard users."
vague_phrases:
  - "let me move the cards around"
  - "reorder items by dragging them"
ai_mistake: "An AI may implement mouse dragging only, so touch screens and keyboard users cannot reorder at all."
related: ["touch-target", "optimistic-update", "undo"]
sources:
  - title: "MDN: HTML Drag and Drop API"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API"
    supports: "Lets users select draggable elements with a mouse, drag them to a droppable element and release the mouse button, with a translucent copy following the pointer."
status: reviewed
updated: 2026-12-15
---

## Explanation
Moving a file into a folder by holding it and letting go is drag and drop. You pick an item up, carry it, and put it down on a target. The three steps match moving a real object.

## Why it exists
Moving things is a physical idea that people grasp without training. Menus and dialogs for "move this there" take more steps. Drag and drop lets the hand do it directly. It has costs: it needs a pointer, so touch and keyboard users need another route.

## Where the name comes from
The name lists the two steps: drag the item, then drop it. The MDN page documents the HTML interfaces, not the origin of the phrase.

## When prompting AI
Say what can be dragged, where it can be dropped, what feedback shows during the drag, and what happens on a bad drop. Always ask for an alternative that works without a mouse.
