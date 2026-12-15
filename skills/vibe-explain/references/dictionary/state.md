---
term: state
slug: state
aliases: [application state, UI state]
fields: [frontend-ui, backend-database, vibe-coding]
topics: [architecture, ui-basics, data]
level: beginner
short_definition: The current data an application or component holds in memory at a given moment, such as form inputs, cart items, or open panels.
example_prompt: "Lift the selectedFilter state out of FilterBar.tsx into src/pages/Catalog.tsx so both the filter chips and the product list stay in sync."
vague_phrases:
  - the data the page is currently holding
  - remembering what the user typed or clicked
  - the number of items in the cart right now
ai_mistake: An AI often duplicates the same piece of state in two components or stores values that could be computed from existing data, causing the UI to drift out of sync.
related: [component, state-machine, single-source-of-truth, empty-state]
english_example: "Resetting the modal state on close stopped old error messages from flashing next time it opened."
sources:
  - title: "React Docs: State: A Component's Memory"
    url: "https://react.dev/learn/state-a-components-memory"
    supports: "defines UI component state as component-specific memory that changes over time as users interact"
  - title: "Wikipedia: State (computer science)"
    url: "https://en.wikipedia.org/wiki/State_(computer_science)"
    supports: "defines state in computing as the stored information a system remembers from preceding events"
status: reviewed
updated: 2026-12-15
---

## Explanation
State is the data your app currently remembers—like whether a dropdown is open, what is typed in a search box, or which items are in a shopping cart. Think of a scoreboard at a basketball game: the numbers on the board show the exact situation right now, and every play updates them. When state changes, the user interface re-renders to match.

## Why it exists
Interactive software cannot behave the same way on every click; what happens next depends on what happened before. Tracking state explicitly lets the UI reflect user actions, loading progress, and server responses cleanly and predictably.

## Where the name comes from
"State" is the plain English word for the condition something is in at a moment in time. Computer science uses it for the stored information a system remembers from earlier events. When it was first used this way is not documented in the cited sources.

## When prompting AI
Say where each piece of state should live (local component state, URL query params, or shared store) and ask the AI to derive calculated values instead of duplicating state in multiple places.
