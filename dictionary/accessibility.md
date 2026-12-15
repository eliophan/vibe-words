---
term: "accessibility"
slug: accessibility
fields: ["frontend-ui"]
topics: ["accessibility", "inclusive-design"]
level: beginner
short_definition: "Designing and building software so people with disabilities can use it."
example_prompt: "Fix accessibility in CheckoutForm.tsx. Give each input a visible label and make all fields, errors, and the submit button reachable by keyboard."
vague_phrases:
  - "make the page work for disabled users"
  - "make this usable without a mouse"
ai_mistake: "An AI adds a title to an icon but leaves the icon impossible to reach from the keyboard."
related: ["contrast", "focus-state"]
sources:
  - title: "What is accessibility? — MDN"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/What_is_accessibility"
    supports: "Defines web accessibility and describes the people and ways of interacting that inclusive design must account for."
status: reviewed
updated: 2026-12-15
---

## Explanation
Accessibility covers how people perceive, navigate, and operate a product. A ramp gives people another way to enter a building. Software can offer similar access through keyboard controls, readable text, and labels that assistive tools can read.

## Why it exists
Interfaces often assume everyone sees the screen, hears alerts, or uses a pointer. Those assumptions can block a user before they reach the feature they came for.

## Where the name comes from
Access means being able to reach or use something. Accessibility names how well the product allows that use. The source does not trace the word's history.

## When prompting AI
Name the actual path to check, such as completing a form with a keyboard or reading a dialog with a screen reader. Include the expected behavior at each step.
