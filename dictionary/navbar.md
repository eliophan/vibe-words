---
term: "navbar"
slug: navbar
aliases: ["navigation bar"]
fields: ["frontend-ui"]
topics: ["navigation", "layout"]
level: beginner
short_definition: "A row or strip of controls for moving between key areas of a site or app."
example_prompt: "Build the navbar in AppShell.tsx with Home, Projects, and Settings. Mark the current link and collapse the links into a menu below 768px."
vague_phrases:
  - "add links across the top"
  - "add the main links for moving around"
ai_mistake: "An AI adds a row of links that overflows on a phone and gives no indication of the current page."
related: ["sidebar", "layout"]
sources:
  - title: "Navbar — Bootstrap"
    url: "https://getbootstrap.com/docs/5.3/components/navbar/"
    supports: "Documents navigation bars with support for links, branding, and responsive collapse."
status: reviewed
updated: 2026-12-15
---

## Explanation
A navbar puts common destinations together, often at the top of a page. It is like a station sign that lists the platforms in one place. Users can find the same destinations as they move through the site.

## Why it exists
A site grows harder to navigate as pages multiply. If every page offers a different set of links in a different position, users have to relearn how to move around.

## Where the name comes from
Navbar shortens navigation bar. Navigation means finding a route, and bar describes the strip containing the controls. The source does not trace the term's history.

## When prompting AI
List the destinations and their order. Specify the current-page indicator and what happens when there is too little room for every label.
