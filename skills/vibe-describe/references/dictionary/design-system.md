---
term: "design system"
slug: design-system
fields: ["frontend-ui"]
topics: ["design-systems", "consistency"]
level: beginner
short_definition: "A shared set of design standards and resources that helps teams build consistent products."
example_prompt: "Use our design system for AccountSettings.tsx. Reuse its input and button components and apply its form spacing tokens."
vague_phrases:
  - "make it follow our design rules"
  - "use the same styling as the rest of the product"
ai_mistake: "An AI copies the look of a button but misses its shared loading and disabled behavior."
related: ["component-library", "design-tokens", "consistency"]
confused_with:
  - slug: component-library
    difference: "A design system includes standards and guidance, while a component library supplies reusable interface parts."
sources:
  - title: "Design Systems 101 — Nielsen Norman Group"
    url: "https://www.nngroup.com/articles/design-systems-101/"
    supports: "Defines design systems, their standards and reusable parts, and how they help teams work consistently at scale."
status: reviewed
updated: 2026-12-15
---

## Explanation
A design system gives teams reusable parts and rules for using them. It is like a chain of stores sharing signs, shelf labels, and a guide for where each sign belongs.

## Why it exists
Different teams face the same interface decisions on different pages. When each solves them alone, the product accumulates small differences and each fix has more places to land.

## Where the name comes from
Design covers decisions about appearance and behavior. System means those decisions, rules, and resources work together. The source describes the practice and leaves the phrase's history open.

## When prompting AI
Point the AI to the system's docs and code. Name the components or tokens it should use and ask it to flag missing patterns before adding replacements.
