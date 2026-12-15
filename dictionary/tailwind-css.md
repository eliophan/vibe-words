---
term: "Tailwind CSS"
slug: tailwind-css
aliases: ["Tailwind"]
fields: ["frontend-ui", "vibe-coding"]
topics: ["css", "styling", "design-systems"]
level: beginner
short_definition: "A CSS framework that styles elements by combining small, single-purpose utility classes directly in your markup."
example_prompt: "Style src/components/PricingCard.tsx using Tailwind CSS utility classes only—no separate CSS file—with p-6, rounded-xl, a responsive grid, and dark mode variants."
vague_phrases:
  - "put short styling class names directly in the HTML"
  - "style this with utility classes instead of a CSS file"
  - "use those p-4 flex rounded classes"
ai_mistake: "An AI writes inline style objects or creates a new custom CSS file that conflicts with the project's Tailwind spacing scale and dark-mode setup."
related: ["shadcn-ui", "padding", "margin", "border-radius", "mobile-first"]
sources:
  - title: "Tailwind CSS Docs: Styling with utility classes"
    url: "https://tailwindcss.com/docs/styling-with-utility-classes"
    supports: "explains styling components by combining single-purpose presentational utility classes directly in markup"
status: reviewed
updated: 2026-12-15
---

## Explanation
Tailwind CSS is a utility-first CSS framework where you style elements by placing short, single-purpose class names—like `flex`, `p-6`, `rounded-xl`, and `text-sm`—directly on HTML or JSX tags. Each class maps to a constrained design scale for spacing, color, and typography instead of arbitrary numbers. Think of it like building with standardized LEGO bricks rather than carving every piece from scratch.

## Why it exists
Large hand-written CSS files accumulate unused rules, naming collisions, and hidden side effects where editing one class breaks another page. Keeping small, predictable utilities right on the element makes styles local, consistent, and safe to delete when a component is removed.

## Where the name comes from
A "tailwind" is a wind blowing in the same direction you are traveling, making progress faster. The official docs use the name "Tailwind CSS" for the framework, though the cited page does not document the naming story.

## When prompting AI
State the Tailwind version used in your project and ask the AI to stick to your configured theme tokens instead of arbitrary brackets like `p-[13px]`. Specify responsive prefixes (`sm:`, `md:`, `lg:`) and dark-mode classes if the screen supports them.
