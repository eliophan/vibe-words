---
term: "spacing"
slug: spacing
fields: ["frontend-ui"]
topics: ["layout", "design-systems"]
level: beginner
short_definition: "The distances between interface parts and between a part's content and its edges."
example_prompt: "Set the spacing in BillingForm.tsx to 4px from label to input, 24px between fields, and 16px inside the form panel."
vague_phrases:
  - "give the items room"
  - "fix the gaps in the form"
  - "it feels too dense"
  - "tighten the spacing"
  - "loosen it up a bit"
ai_mistake: "An AI adds the same gap between every item and makes labels look detached from their fields."
related: ["layout", "proximity-design"]
sources:
  - title: "Spacing — Carbon Design System"
    url: "https://carbondesignsystem.com/elements/spacing/overview/"
    supports: "Defines spacing between elements and explains margins, padding, and shared spacing scales."
status: reviewed
updated: 2026-12-15
---

## Explanation
Spacing helps readers see what belongs together. Think of books grouped close on one shelf with a gap before the next subject. In a form, a small gap ties a label to its input and a larger one separates fields.

## Why it exists
Readers infer structure from distance before they read the labels. If each gap is the same, nearby items compete for the same apparent connection.

## Where the name comes from
Space is the open area around or between things. Spacing describes how that area is distributed. The source does not trace the term's history.

## When prompting AI
Give the gaps within groups and between groups separately. Say when to reuse a spacing scale and when the gap should change with screen width.
