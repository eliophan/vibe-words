---
term: "badge"
slug: badge
sense: "UI component"
aliases: ["status badge", "notification badge"]
fields: ["frontend-ui"]
topics: ["components", "visual-design", "status"]
level: beginner
short_definition: "A small visual label or counter attached to an element to highlight status, category, or unread counts at a glance."
example_prompt: "Add a status badge to each row in src/components/InvoiceTable.tsx showing Paid (green), Pending (amber), or Overdue (red), plus a numeric unread badge on the Inbox nav button with screen-reader text."
vague_phrases:
  - "the small colored pill showing status like Paid or Beta"
  - "the little number bubble on the notification bell"
  - "a tiny tag showing unread count"
ai_mistake: "An AI relies only on color without readable text or accessible labels, or drops bare numbers next to buttons so screen readers announce confusing random digits."
related: ["icon", "variants-figma", "shadcn-ui"]
sources:
  - title: "Bootstrap 5.3 Docs: Badges"
    url: "https://getbootstrap.com/docs/5.3/components/badge/"
    supports: "describes badges as small count and labeling components used with headings, links, or buttons, and notes accessibility context for screen readers"
status: reviewed
updated: 2026-12-15
---

## Explanation
A badge is a small pill or dot placed next to a heading, row, or icon to show a quick status ("New", "Paid", "Beta") or a numeric counter ("4" unread messages). It draws the eye to metadata without taking up a full column or sentence. Think of a "FRAGILE" sticker or a small color-coded dot stuck onto a folder corner so you can spot its status instantly.

## Why it exists
Users scanning a table, inbox, or menu need to spot urgent items and states in a split second without reading every word of every row. Compact status labels and counters compress that state into a scannable visual cue.

## Where the name comes from
In everyday English, a badge is a pin or emblem worn to show a role or status. The UI sense looks like a borrowing of that idea. Bootstrap's documentation uses the term for small count and labeling components, but the history of the UI name is not documented in the cited source.

## When prompting AI
Specify the exact states or counts the badge represents, its color mapping, and a cap for large numbers (such as `99+`). Ask the AI to include visually hidden screen-reader text like "4 unread notifications" so a bare number makes sense out loud.
