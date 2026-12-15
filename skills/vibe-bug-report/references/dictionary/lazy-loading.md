---
term: "lazy load"
slug: lazy-loading
aliases: ["lazy loading", "deferred loading", "load on demand"]
fields: ["frontend-ui", "backend-database"]
topics: ["performance", "loading"]
level: beginner
short_definition: "Loading a resource only when it is about to be needed, not when the page first loads."
example_prompt: "Lazy load the images below the fold in Gallery.tsx with loading=\"lazy\" and explicit width and height. Do not lazy load the first hero image. Check that Largest Contentful Paint does not get worse."
vague_phrases:
  - "only load images when I scroll to them"
  - "make the page load faster at the start"
ai_mistake: "An AI may lazy load every image including the hero image, which delays the main picture, and forget width and height, so the page jumps."
related: ["infinite-scroll", "pagination", "layout-shift", "caching"]
sources:
  - title: "MDN: Lazy loading"
    url: "https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Lazy_loading"
    supports: "Lazy loading identifies non-critical resources and loads them only when needed, shortening the critical rendering path, often triggered by scrolling or navigation."
  - title: "Wikipedia: Lazy loading"
    url: "https://en.wikipedia.org/wiki/Lazy_loading"
    supports: "Lazy loading, also known as asynchronous loading, defers initialization of an object until it is needed."
status: reviewed
updated: 2026-12-15
---

## Explanation
You do not cook every dish on the menu before guests arrive; you cook what they order. Lazy loading does the same for a page: images, scripts or data that are not in view yet wait until the user is about to need them.

## Why it exists
Pages carry many large resources, and most are not needed at the first moment. Loading everything at the start makes the visible part wait for the invisible part. Delaying the non-critical items makes the first view faster and saves data for items never seen.

## Where the name comes from
"Lazy" here means "does work only when forced". Wikipedia says the technique defers initialization of an object until it is needed. The sources listed do not document who first coined the term.

## When prompting AI
Say what to lazy load and what not to: the content visible at first load should load normally. Ask to reserve space (width and height) so the layout does not jump. Name the trigger, such as scroll near the viewport.
