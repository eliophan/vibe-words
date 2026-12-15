---
term: "split screen"
slug: split-screen
aliases: ["split view", "two-pane layout", "side-by-side layout"]
fields: ["frontend-ui", "game-design"]
topics: ["layout", "mobile-ui"]
level: beginner
short_definition: "A screen divided into two areas that show different content at the same time."
example_prompt: "Make the editor page a split screen: Markdown input on the left and live preview on the right, each 50% wide with a draggable divider, stacked vertically below 700px."
vague_phrases:
  - "show two things side by side"
  - "list on the left, details on the right"
ai_mistake: "An AI may fix both panes at half width and forget the small screen, so on a phone each pane is too narrow to use."
related: ["adaptive-layout", "grid-layout", "max-width"]
sources:
  - title: "Android Developers: Support multi-window mode"
    url: "https://developer.android.com/develop/ui/compose/layouts/adaptive/support-multi-window-mode"
    supports: "Split-screen mode fills the screen with two apps, side by side or one above the other, and users can drag the divider to resize them."
status: draft
updated: 2026-12-15
---

## Explanation
Think of a desk where you have a book open on one side and a notebook on the other. Split screen puts two views next to each other, so you can read in one and write in the other. It can be the operating system showing two apps, or one app showing two panes.

## Why it exists
Many tasks need two things at once: a list and its details, a source and its preview. Switching back and forth makes people lose track. Showing both removes the switch, as long as the screen is wide enough.

## Where the name comes from
The words are plain: the screen is split into parts. Android documentation uses "split-screen mode" for two apps shown side by side or one above the other. The history of the term is not documented in the listed source.

## When prompting AI
Say which content goes in each pane, the widths, whether the divider can move, and what happens on narrow screens (stack, or show one pane at a time).
