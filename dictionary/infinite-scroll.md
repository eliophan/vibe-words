---
term: "infinite scroll"
slug: infinite-scroll
aliases: ["infinite scrolling", "endless scrolling", "load more on scroll"]
fields: ["frontend-ui"]
topics: ["lists", "navigation"]
level: beginner
short_definition: "A list that adds more items automatically when the user scrolls near the bottom."
example_prompt: "Turn the feed in Feed.tsx into infinite scroll: fetch 20 posts at a time with an IntersectionObserver on a sentinel at the bottom, show a loading row, stop when the API returns no next cursor, and keep a visible footer link."
vague_phrases:
  - "keep loading posts as I scroll"
  - "no page buttons, just scroll"
ai_mistake: "An AI may append items forever without removing old ones or offering a way to the footer, so the page gets slow and the footer is unreachable."
related: ["pagination", "lazy-loading", "layout-shift"]
confused_with:
  - slug: pagination
    difference: "Infinite scroll adds items to the same page as you scroll, while pagination splits results into pages the user moves between."
sources:
  - title: "NN/g: Infinite Scrolling: When to Use It, When to Avoid It"
    url: "https://www.nngroup.com/articles/infinite-scrolling-tips/"
    supports: "Infinite scrolling is a listing-page approach that loads content continuously as the user scrolls down and removes pagination, but it is not a fit for every site."
  - title: "Wikipedia: Infinite scrolling"
    url: "https://en.wikipedia.org/wiki/Infinite_scroll"
    supports: "Also called endless scrolling; new material is added to the bottom as the user scrolls, in contrast to pagination."
status: reviewed
updated: 2026-12-15
---

## Explanation
Think of a conveyor belt that keeps bringing sushi plates as you eat. You never ask for the next batch. An infinite scroll list works like that: when you near the end, the app fetches more items and adds them.

## Why it exists
Browsing feeds is a low-effort task, and clicking "next page" interrupts it. Loading more as the user scrolls removes that step. The trade-off: people lose their place, cannot reach the footer, and long lists use memory. NN/g says it suits some sites and not others.

## Where the name comes from
The name describes the feel: the list seems to have no end. Wikipedia adds that it is also called endless scrolling. The sources do not name who first used the term.

## When prompting AI
Give the batch size, the trigger (a sentinel near the bottom), the loading and end states, and how a user returns to their place. Ask for a fallback "Load more" button if the footer matters.
