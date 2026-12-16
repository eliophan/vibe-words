---
term: "roving tabindex"
slug: roving-tabindex
aliases: ["roving focus", "arrow-key tab group"]
fields: [frontend-ui]
topics: [accessibility, keyboard, interaction]
level: intermediate
short_definition: "Keeping only one item at `tabindex=\"0\"` inside a toolbar, tab list, or menu while arrow keys move focus and set all sibling items to `tabindex=\"-1\"`."
example_prompt: "Implement roving tabindex on the segmented toolbar so pressing Tab enters the group once, Left/Right arrows move between buttons, and Tab exits straight to the next section."
vague_phrases:
  - "pressing Tab forces the user to step through all 20 toolbar buttons one by one"
  - "make arrow keys navigate inside a tab bar or menu while Tab jumps over the whole group"
  - "remember the last active item when tabbing back into a toolbar"
ai_mistake: "An AI leaves every button inside a tab list or toolbar at `tabindex=\"0\"`, forcing keyboard users to press Tab dozens of times just to pass a toolbar."
related: [focus-trap, focus-state, accessibility, keyboard-shortcut]
sources:
  - title: "MDN Web Docs — tabindex global attribute"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/tabindex"
    supports: "Setting tabindex=\"0\" includes an element in sequential Tab order while tabindex=\"-1\" allows programmatic focus via script (such as arrow-key handlers) without adding extra Tab stops."
updated: 2026-12-16
---

## Explanation
Roving tabindex makes a composite widget—like a tab bar, radio group, toolbar, or listbox—occupy just one single stop in the page's Tab order. Only the currently active item carries `tabindex="0"` while all its siblings carry `tabindex="-1"`; pressing arrow keys moves `tabindex="0"` and focus to the next sibling. Think of a bookmark inside a chapter: Tab jumps between chapters, while arrow keys turn pages inside the open chapter.

## Why it exists
A dense interface with toolbars, tab strips, and grids can easily have 100+ interactive buttons. Without roving tabindex, keyboard users must hammer Tab through every single icon to reach the main content.

## Where the name comes from
Roving means moving from place to place: the single `tabindex="0"` attribute roves across items as the user navigates with arrow keys.

## When prompting AI
Name the composite widget (tabs, toolbar, menu, radio group), specify Left/Right or Up/Down plus Home/End arrow handling, and confirm the widget remembers the last focused item when the user Tabs out and back in.
