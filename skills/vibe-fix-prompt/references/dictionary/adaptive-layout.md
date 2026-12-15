---
term: "adaptive layout"
slug: adaptive-layout
fields: ["frontend-ui"]
topics: ["mobile", "layout"]
level: beginner
short_definition: "A screen arrangement that changes to suit available space or input, such as switching from a single pane to two panes."
example_prompt: "Build an adaptive layout for MailScreen. Below 840 logical pixels, show the list or message in one pane. At 840 or wider, show both panes and keep the selected message when resizing."
vague_phrases: ["make the tablet screen less stretched", "show a sidebar when there is room"]
ai_mistake: "An AI stretches the phone layout across a tablet, so reading a message still takes the user away from the list even when both could fit."
related: ["safe-area", "touch-target"]
sources:
  - title: "Flutter documentation on adaptive and responsive design"
    url: "https://docs.flutter.dev/ui/adaptive-responsive"
    supports: "Flutter's distinction between fitting the available space and making the interface usable in that space."
status: reviewed
updated: 2026-12-15
---

## Explanation
In Flutter's distinction, responsive layout adjusts where elements fit, and adaptive layout changes how the UI works in the available space. A mail app can show messages on a separate screen on a phone and beside the list on a tablet. It is like seating two people at a small table and moving to a larger one when more guests arrive.

## Why it exists
Window size and input methods vary across devices and can change while the app is open. An arrangement that fits can still waste space or make common actions harder.

## Where the name comes from
Adaptive describes adjusting to the conditions, and layout is the arrangement of the interface. The source does not document the history of the phrase.

## When prompting AI
Give the AI the window width or input condition and the arrangement to use in each case. Specify what state to keep when crossing the breakpoint.
