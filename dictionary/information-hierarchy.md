---
term: "information hierarchy"
slug: information-hierarchy
aliases: ["visual hierarchy"]
fields: ["frontend-ui"]
topics: ["layout", "visual-design"]
level: beginner
short_definition: "The order of importance of content on a screen, which the design can express through size, contrast, position and grouping."
example_prompt: "Fix the information hierarchy of the pricing page: make the plan name and price the strongest items, the feature list second, and the legal note smallest and last."
vague_phrases:
  - "the page looks busy and I do not know where to look"
  - "make the important part stand out"
  - "everything looks the same"
  - "the page looks cluttered"
ai_mistake: "Asked to \"make it pop\", an AI makes many things bigger or bolder at once. When everything is loud, nothing stands out and the hierarchy is lost."
related: ["visual-weight", "proximity-design", "type-scale"]
sources:
  - title: "Nielsen Norman Group: Visual hierarchy in UX"
    url: "https://www.nngroup.com/articles/visual-hierarchy-ux-definition/"
    supports: "definition; made with colour, contrast, scale and grouping; guides attention"
  - title: "Wikipedia: Visual hierarchy"
    url: "https://en.wikipedia.org/wiki/Visual_hierarchy"
    supports: "concept of visual hierarchy linked to Gestalt psychology; use in UX design"
  - title: "Apple Human Interface Guidelines: Layout"
    url: "https://developer.apple.com/design/human-interface-guidelines/layout"
    supports: "order content by relative importance"
status: reviewed
updated: 2026-12-15
---

## Explanation
Information hierarchy is the order of importance that a screen shows. Size, colour, contrast, position and grouping tell the reader what to look at first, second and third.
It is like a newspaper front page: one big headline, then smaller stories, then small print.

## Why it exists
People do not read a screen from corner to corner. They scan, and they decide in a second where to go next.
If all items have the same weight, the reader has to work out the order alone, and many leave. A clear hierarchy does that work for them.
The underlying cause is that attention is limited. Design must spend it on purpose.

## Where the name comes from
Information means the content. A hierarchy puts things in a ranked order. Wikipedia connects the concept of visual hierarchy to Gestalt psychology. The sources do not trace the origin of either phrase.

## When prompting AI
List the items in order of importance and say what should be first. Ask the AI to use size, weight and spacing for the order, and to keep only one strongest element per section.
