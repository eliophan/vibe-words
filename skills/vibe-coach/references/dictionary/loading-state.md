---
term: "loading state"
slug: loading-state
fields: ["frontend-ui"]
topics: ["feedback", "async-ui"]
level: beginner
short_definition: "What an interface shows and allows while it waits for data or work to finish."
example_prompt: "Add a loading state to InvoiceList.tsx. Keep the toolbar visible, show three placeholders on the first fetch, and replace them when the fetch settles."
vague_phrases:
  - "show something while the data comes in"
  - "make it clear the page is still working"
  - "it's stuck loading"
ai_mistake: "An AI shows a no-invoices message until the request returns, so people think their invoices disappeared."
related: ["skeleton", "error-state", "empty-state"]
confused_with:
  - slug: skeleton
    difference: "A loading state describes the interface while work is pending, while a skeleton is one possible placeholder."
sources:
  - title: "Loading — Carbon Design System"
    url: "https://carbondesignsystem.com/components/loading/usage/"
    supports: "Explains how loading indicators tell people when retrieval or slow work is in progress."
status: reviewed
updated: 2026-12-15
---

## Explanation
A loading state tells people the app is still working. It is like the number display in a deli showing that customers are being served while you wait. The interface might show a message, a progress indicator, or placeholders.

## Why it exists
Network requests and background work take time. If nothing changes after a user acts, they have little basis for deciding whether to wait, retry, or leave.

## Where the name comes from
Loading names the work in progress. State names the interface condition during that work. The source does not trace the phrase's history.

## When prompting AI
Describe what to show, what controls stay usable, and what takes over on success, failure, or an empty result. Specify whether old content can stay visible during a refresh.
