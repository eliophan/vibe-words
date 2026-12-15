---
term: "breadcrumb"
slug: breadcrumb
aliases: ["breadcrumbs", "breadcrumb trail"]
fields: ["frontend-ui"]
topics: ["navigation", "information-architecture", "usability"]
level: beginner
short_definition: "A horizontal trail of links showing the user's current position within a site's hierarchy, from the home page down to the active page."
example_prompt: "Add a breadcrumb trail above the product title in src/pages/ProductPage.tsx using <nav aria-label='Breadcrumb'> with links for Home > Category > Subcategory and plain text with aria-current='page' for the current item."
vague_phrases:
  - "the path links like Home / Shop / Shoes at the top"
  - "show where I am in the folder hierarchy"
  - "clickable hierarchy trail above the page heading"
ai_mistake: "An AI makes the current page a redundant clickable link or builds a multi-line wrapping trail on mobile that pushes the main content down."
related: ["information-hierarchy", "footer", "tab"]
sources:
  - title: "Wikipedia: Breadcrumb navigation"
    url: "https://en.wikipedia.org/wiki/Breadcrumb_(navigation)"
    supports: "defines a breadcrumb trail as a navigational aid showing location within a program or website and traces the name to the trail of bread crumbs in Hansel and Gretel"
  - title: "Nielsen Norman Group: Breadcrumbs"
    url: "https://www.nngroup.com/articles/breadcrumbs/"
    supports: "explains that breadcrumbs support wayfinding by listing ancestor links from the home page to the current page"
status: reviewed
updated: 2026-12-15
---

## Explanation
A breadcrumb is a compact row of links—such as `Home / Shop / Running Shoes`—usually placed near the top of a page to show where you are inside a site's hierarchy. Clicking any earlier item jumps straight back up to that parent category without hitting the browser Back button repeatedly. Think of a "You are here" map path in a large building that lists the floor, wing, and room.

## Why it exists
Users frequently land deep inside a site from a search engine or shared link, with no memory of the parent categories above that page. Without a visible hierarchy trail, they feel disoriented and struggle to browse up one level to related items.

## Where the name comes from
Wikipedia notes that the name alludes to the trail of bread crumbs left by Hansel and Gretel in the German fairy tale so they could find their way back. The cited sources do not document the exact first website or program to use the term.

## When prompting AI
Ask for a semantic `<nav aria-label="Breadcrumb">` containing an ordered list, links for every ancestor level, and non-clickable text with `aria-current="page"` for the current page. Specify how to truncate or scroll the trail on narrow mobile screens.
