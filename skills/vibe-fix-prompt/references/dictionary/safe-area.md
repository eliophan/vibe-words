---
term: "safe area"
slug: safe-area
fields: ["frontend-ui"]
topics: ["mobile", "layout"]
level: beginner
short_definition: "The part of a screen where content can avoid obstructions such as a notch or system bars."
example_prompt: "In Flutter SettingsPage, use SafeArea to keep the title and Save button inside the safe area. Let the background fill the screen. Verify both controls remain visible and tappable in portrait and landscape on a notched device."
vague_phrases: ["keep the title clear of the notch", "stop the bottom button hiding behind the home bar"]
ai_mistake: "An AI adds fixed top and bottom padding that clears the notch in portrait but leaves landscape controls partly covered."
related: ["touch-target", "adaptive-layout"]
sources:
  - title: "Flutter SafeArea API reference"
    url: "https://api.flutter.dev/flutter/widgets/SafeArea-class.html"
    supports: "Insets that help widgets avoid operating system intrusions."
status: reviewed
updated: 2026-12-15
---

## Explanation
Put important text and controls inside the safe area. The framework supplies insets so the app can adjust when the usable area changes. It is like keeping text inside a picture frame while the picture itself extends under the frame.

## Why it exists
An edge-to-edge app window can include space used by system bars or a physical cutout. The size and position of those obstructions vary by device and orientation.

## Where the name comes from
Safe means protected from obstructions, and area is the portion of the view where content can fit. The source does not document the history of the phrase.

## When prompting AI
Name the controls that need protection and the elements that can extend to the edges. Ask for checks on devices or emulators with different insets.
