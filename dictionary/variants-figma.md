---
term: "variants"
slug: variants-figma
sense: "UI components"
aliases: ["component variants", "Figma variants"]
fields: ["frontend-ui"]
topics: ["design-systems", "components", "figma"]
level: beginner
short_definition: "Grouped versions of one UI component that differ by defined properties such as size, state, or visual style."
example_prompt: "Implement src/components/Button.tsx with variants for intent (primary, secondary, ghost), size (sm, md, lg), and state (default, disabled, loading), using a typed prop union."
vague_phrases:
  - "different versions of the same button"
  - "primary, secondary, and disabled styles for one component"
  - "all the states of a component grouped together"
ai_mistake: "An AI creates separate files like PrimaryButton.tsx and DangerButton.tsx with duplicated markup instead of one component with clean variant props."
related: ["frame-figma", "shadcn-ui", "discriminated-union"]
sources:
  - title: "Figma Help: Create and use variants"
    url: "https://help.figma.com/hc/en-us/articles/360056440594-Create-and-use-variants"
    supports: "defines variants as a way to group similar components with slight differences—like button states, sizes, and modes—into one container with properties and values"
status: reviewed
updated: 2026-12-15
---

## Explanation
Variants are the different versions of a single UI component—such as a button's primary, secondary, small, large, or disabled forms—grouped together under named properties. Instead of hunting through ten separate components, you pick one component and flip its switches. Think of a T-shirt listing on a store page: it is one product with selectors for size and color rather than twenty separate pages.

## Why it exists
Real interfaces need small visual and behavioral variations of the same building block across many screens. Treating every combination as an independent component multiplies maintenance work and causes styles to drift out of sync.

## Where the name comes from
"Variant" is an everyday English word for a slightly different form of the same thing. Figma Help uses it for grouped component versions with configurable properties; the cited source does not document the term's wider history in UI engineering.

## When prompting AI
List every variant axis and its allowed values—for example, `variant: "primary" | "secondary" | "destructive"` and `size: "sm" | "md" | "lg"`—plus the default value. This guides the AI to build one reusable component with strict types instead of copy-pasted lookalikes.
