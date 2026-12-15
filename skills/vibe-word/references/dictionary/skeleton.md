---
term: "skeleton"
slug: skeleton
aliases: ["skeleton screen", "skeleton loader"]
fields: ["frontend-ui"]
topics: ["feedback", "async-ui"]
level: beginner
short_definition: "A loading placeholder that resembles the shape and size of the content that will replace it."
example_prompt: "Show three skeleton rows in InvoiceList.tsx while the first fetch is pending. Match each real row's height and replace them on success or error."
vague_phrases:
  - "show gray shapes while the page loads"
  - "reserve the places where the content goes"
ai_mistake: "An AI uses a tiny spinner and the page jumps when the invoice rows appear."
related: ["loading-state", "layout-shift"]
confused_with:
  - slug: loading-state
    difference: "A skeleton is a placeholder shaped like the coming content, while a loading state can use any suitable feedback."
sources:
  - title: "Skeleton — Material UI"
    url: "https://mui.com/material-ui/react-skeleton/"
    supports: "Shows placeholders that preview the shape of content during loading."
status: reviewed
updated: 2026-12-15
---

## Explanation
A skeleton previews the rough shape of content that is still loading. It is like a picture frame that holds its spot on a wall before the picture arrives. An article preview can show a block for the photo and bars for the title.

## Why it exists
A blank page leaves users guessing what is coming. Reserving space for the expected content can also keep nearby controls from moving when data arrives.

## Where the name comes from
Skeleton means the underlying frame. Here the placeholders show the rough frame of the content. The source shows the component's use and does not trace the name's history.

## When prompting AI
Name what is loading and give the shapes and sizes to match. Say when to remove the placeholders and what the interface should show if loading fails.
