---
term: "card"
slug: card
fields: ["frontend-ui"]
topics: ["layout", "components"]
level: beginner
short_definition: "A visual block that groups content and controls for one item or subject."
example_prompt: "Show each order in a card in OrderHistory.tsx with its number, date, status, and a View order link. Use the same order for all four items."
vague_phrases:
  - "put each item in its own box"
  - "make each order a separate block"
ai_mistake: "An AI combines two orders in one block and makes it hard to tell which status belongs to which order."
related: ["layout", "component-library"]
sources:
  - title: "Card — Material UI"
    url: "https://mui.com/material-ui/react-card/"
    supports: "Defines cards as surfaces for content and actions on a single topic and shows examples."
status: reviewed
updated: 2026-12-15
---

## Explanation
A card keeps a small set of details about one thing together. Think of a library catalog card with a title and the details for one book. In an app, labels and actions sit with the item they refer to.

## Why it exists
When several similar items appear together, their details can blur across boundaries. A repeatable grouping helps users scan the list and act on the intended item.

## Where the name comes from
Card suggests a self-contained piece that holds a small set of information. The source shows how the word is used for interfaces and does not trace that usage's history.

## When prompting AI
Name the item each card represents and which fields and actions belong to it. Say how cards should handle long titles or missing data.
