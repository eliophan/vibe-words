---
term: component
slug: component
aliases: [UI component]
fields: [frontend-ui, vibe-coding]
topics: [ui-basics, architecture, modularity]
level: beginner
short_definition: A self-contained, reusable building block of a user interface—such as a button, card, or navbar—with its own markup and behavior.
example_prompt: "Extract the repeated pricing box in src/pages/Home.tsx into a reusable PricingCard component in src/components/PricingCard.tsx that accepts plan, price, and onSelect props."
vague_phrases:
  - reusable UI piece like a button or card
  - a small section of the page I can use in many places
  - split this big page into smaller building blocks
ai_mistake: Asked to add a new screen, an AI often writes one giant 500-line file with duplicated buttons and forms instead of reusing existing components.
related: [frontend, state, boilerplate, separation-of-concerns]
english_example: "Updating the Button component fixed the focus ring across twenty pages at once."
sources:
  - title: "React Docs: Your First Component"
    url: "https://react.dev/learn/your-first-component"
    supports: "defines UI components as reusable building blocks combining markup, logic, and styling"
  - title: "Wikipedia: Component-based software engineering"
    url: "https://en.wikipedia.org/wiki/Component-based_software_engineering"
    supports: "general software engineering background on decomposing systems into reusable, encapsulated components"
status: reviewed
updated: 2026-12-15
---

## Explanation
A component is a reusable piece of an interface—like a button, search bar, or user avatar—that bundles its own layout, styling, and interactive behavior. Think of Lego bricks: you design a brick once and snap it together in different combinations to build whole pages. Changing one component updates every screen that uses it.

## Why it exists
Copying and pasting the same HTML and event handlers onto ten pages makes every design tweak slow and error-prone. Components let teams isolate a piece of UI, pass data into it through inputs (props), and test or update it in one place.

## Where the name comes from
"Component" is the everyday English word for a part of a larger whole. Software engineering adopted it for independent, replaceable modules, and UI frameworks like React popularized it for reusable interface pieces.

## When prompting AI
Point the AI to your existing `components/` folder first so it reuses your design system instead of inventing duplicates. When asking for a new component, name its inputs (props), visual states, and what it should not own (such as data fetching).
