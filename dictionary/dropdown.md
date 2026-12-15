---
term: "dropdown"
slug: dropdown
aliases: ["drop-down"]
fields: ["frontend-ui"]
topics: ["interaction", "forms"]
level: beginner
short_definition: "A control that opens a list of choices when activated."
example_prompt: "Use a dropdown in ShippingForm to choose Standard or Express delivery. Make Standard the default and allow keyboard selection."
vague_phrases:
  - "put the options in a list that opens"
  - "let me click to pick from a list"
ai_mistake: "An AI shows every delivery choice as a separate button and wraps them across several rows."
related: ["modal", "focus-state"]
sources:
  - title: "The HTML Select element — MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select"
    supports: "Describes the select control and its drop-down list of options."
status: reviewed
updated: 2026-12-15
---

## Explanation
A dropdown keeps choices out of the way until a user opens the control. Think of a folded restaurant menu that opens to show the available dishes. The closed control often shows the current choice.

## Why it exists
A permanent list can take space away from the main task. Hiding its choices keeps the screen compact when users already know what to look for.

## Where the name comes from
Drop down describes the list opening below the control in a common layout. The source uses the spelling drop-down and does not trace its history.

## When prompting AI
Name the choices, which one starts selected, and whether users can choose one or several. Describe how the list should work with a keyboard.
