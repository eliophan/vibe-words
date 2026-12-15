---
term: "UX"
slug: ux
aliases: ["user experience"]
fields: ["frontend-ui", "vibe-coding"]
topics: ["user-experience", "usability", "product-design"]
level: beginner
short_definition: "The overall quality of every interaction a person has with a product, including how clearly, smoothly, and effectively it meets their needs."
example_prompt: "Audit the checkout UX in src/pages/CheckoutPage.tsx: remove unnecessary form steps, preserve entered fields if payment fails, and show clear recovery actions for declined cards."
vague_phrases:
  - "how smooth and enjoyable the app feels to use"
  - "the overall user journey from start to finish"
  - "fix the awkward flow so users do not get stuck"
ai_mistake: "When asked to improve UX, an AI only polishes colors and shadows instead of fixing slow flows, confusing error recovery, or extra steps."
related: ["usability", "empty-state", "progressive-disclosure", "optimistic-update"]
confused_with:
  - slug: ui
    difference: "UX is the end-to-end experience and ease of reaching a goal, while UI is the visual controls and screens you interact with along the way."
sources:
  - title: "Nielsen Norman Group: The Definition of User Experience (UX)"
    url: "https://www.nngroup.com/articles/definition-user-experience/"
    supports: "defines user experience as encompassing all aspects of the end-user's interaction with a company, its services, and its products"
status: draft
updated: 2026-12-15
---

## Explanation
UX stands for "user experience"—the complete experience a person has when using a product, from first discovering it to completing tasks and recovering from errors. It covers speed, clarity, workflow structure, copy, and emotional trust, not just how the screens look. Think of dining at a restaurant: the UI is the menu layout and tableware, while the UX is the whole evening from booking a table to how fast the food arrives and how easy it is to pay.

## Why it exists
A visually polished interface can still frustrate people if it hides key actions, loses their work on an error, or forces ten clicks for a simple job. Thinking in terms of UX keeps teams focused on the user's real goal across every step, not just individual components.

## Where the name comes from
"UX" is an abbreviation for "user experience" (using "X" for the sound of "ex-"). Nielsen Norman Group—co-founded by Don Norman and Jakob Nielsen—defines the term broadly across all user interactions; the cited definition page does not document the exact coining date.

## When prompting AI
Describe the user's goal, friction points, and failure paths—such as "keep form inputs if the request fails" or "let users undo a delete for 5 seconds." Naming the workflow problem pushes the AI to improve behavior instead of just tweaking CSS.
