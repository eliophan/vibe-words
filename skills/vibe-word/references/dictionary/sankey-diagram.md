---
term: "Sankey diagram"
slug: sankey-diagram
aliases: ["Sankey chart", "flow diagram", "alluvial diagram"]
fields: [ai-data-analysis]
topics: [charts, visualization, analytics]
level: intermediate
short_definition: "A flow diagram where arrow widths are strictly proportional to quantity, showing how traffic, budget, or users split and drop off across multi-step stages."
example_prompt: "Generate a Sankey diagram of user journeys from acquisition channel -> onboarding step -> paid plan or drop-off, grouping tiny paths under 2% into 'Other' so ribbons stay clean and readable."
vague_phrases:
  - "visualize how traffic splits across landing pages, signups, and drop-offs with thick and thin flowing ribbons"
  - "show where money or energy goes from revenue sources down to expense categories and profit"
  - "the flowing ribbon chart showing multi-stage branching and drop-off"
ai_mistake: "An AI plots 40 tiny ungrouped nodes in a Sankey diagram, tangling ribbons into unreadable spaghetti."
related: [marketing-funnel, heatmap, chart]
sources:
  - title: "Wikipedia — Sankey diagram"
    url: "https://en.wikipedia.org/wiki/Sankey_diagram"
    supports: "A Sankey diagram is a flow diagram in which the width of each connecting band is proportional to the quantity flowing between stages."
updated: 2026-12-16
---

## Explanation
A Sankey diagram visualizes flows moving from left to right across stages—like acquisition sources → landing pages → checkout → paid vs abandoned, or revenue → cost categories → net profit—with every connecting ribbon scaled in width to the exact share flowing along that path. Think of a river delta seen from above: thick main channels and thin side tributaries make it effortless to see where the bulk of the water goes.

## Why it exists
A linear funnel bar chart only shows one straight path, whereas real user journeys and budgets branch across multiple channels, plans, and exit paths simultaneously. Sankey diagrams make multi-branch conservation and drop-off obvious in one view.

## Where the name comes from
Named after Irish engineer Matthew Henry Phineas Riall Sankey, who used this proportional-arrow diagram in 1898 to illustrate steam-engine energy efficiency.

## When prompting AI
Limit the diagram to 3–5 stages and collapse tiny flows (under 2–3%) into an `Other` node, label each node with both count and percentage, and keep flow conservation honest (every node's outgoing widths must match its incoming width unless an explicit `Drop-off` exit is shown).
