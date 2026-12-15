---
term: "dashboard"
slug: dashboard
aliases: ["analytics dashboard"]
fields: ["frontend-ui", "ai-data-analysis"]
topics: ["data-visualization", "layout", "reporting"]
level: beginner
short_definition: "A screen that brings together key metrics, charts, and summary status views so users can monitor a system or business at a glance."
example_prompt: "Build an operations dashboard in src/pages/DashboardPage.tsx with four top KPI cards (MRR, Active Users, Churn, Open Tickets), a 30-day revenue line chart, and a filterable recent-orders table."
vague_phrases:
  - "an overview screen with stats, charts, and summary cards"
  - "the main admin page showing live numbers and graphs"
  - "a control panel to monitor key metrics"
ai_mistake: "An AI packs a dashboard with ten competing rainbow charts and fake metrics instead of a clear hierarchy of the few numbers the user actually needs to act on."
related: ["information-hierarchy", "grid-layout", "tabular-numbers", "empty-state"]
sources:
  - title: "Wikipedia: Dashboard (computing)"
    url: "https://en.wikipedia.org/wiki/Dashboard_(computing)"
    supports: "defines a computing dashboard as a GUI providing at-a-glance views of data relevant to an objective or process, and traces the name to the automobile instrument panel"
status: reviewed
updated: 2026-12-15
---

## Explanation
A dashboard is an overview screen that displays the most important numbers, trends, and alerts for a product, team, or system in one place. It combines summary cards, charts, and tables connected to live or regularly updated data so you can spot problems without digging through raw reports. It works just like a car's instrument panel: speed, fuel, and warning lights sit right in front of you at a glance.

## Why it exists
Decision-makers and operators cannot run separate queries or open six different tools every time they want to check if things are healthy. Consolidating key indicators into one scannable view turns scattered data into immediate situational awareness.

## Where the name comes from
Wikipedia says the computing term comes from the automobile dashboard, the instrument panel where drivers check major functions at a glance. It traces early predecessors to Executive Information Systems in the 1980s, and notes that Microsoft promoted "digital dashboards" in the late 1990s.

## When prompting AI
List the exact 3 to 5 metrics that matter most, the date range or filter controls, and the drill-down action when a user clicks a card or chart. Ask for `tabular-nums` on numbers, loading skeletons, and a clear empty state when no data matches the filter.
