---
term: "toggle"
slug: toggle-switch
sense: on/off control
aliases: ["toggle switch", "switch", "on/off switch"]
fields: ["frontend-ui"]
topics: ["forms", "controls"]
level: beginner
short_definition: "A control with two states, on and off, that takes effect as soon as it is flipped."
example_prompt: "Add a toggle switch for 'Email notifications' to Settings.tsx: a button with role=\"switch\" and aria-checked, a visible label, off by default, saving immediately without a Save button."
vague_phrases:
  - "an on off button"
  - "a switch like in phone settings"
ai_mistake: "An AI may build the toggle as a checkbox that needs a Save button, so the change does not take effect when flipped."
related: ["feature-flag", "default-value", "touch-target"]
sources:
  - title: "NN/g: Toggle-Switch Guidelines"
    url: "https://www.nngroup.com/articles/toggle-switch-guidelines/"
    supports: "Toggle switches are digital on/off switches that choose between two mutually exclusive options, always have a default value, and should give immediate results."
status: reviewed
updated: 2026-12-15
---

## Explanation
A light switch is either on or off, never half. A toggle is that switch on a screen. You flip it, and the setting changes at once.

## Why it exists
Many settings are yes or no. A checkbox plus a Save button asks for an extra step and hides the result. A toggle copies a real switch, so people know it acts right away. NN/g adds that it must always have a default state and its label should say clearly what "on" means.

## Where the name comes from
"Toggle" means to switch between two states. NN/g opens with the example of a kettle switch to explain it. The page does not document the word's history.

## When prompting AI
Say what "on" means, the default, whether it saves immediately, and the label text. Ask for correct accessibility roles. Do not use a toggle where the user must press a button to apply the change.
