---
term: "header"
slug: header-layout
sense: page layout
aliases: ["page header", "top bar", "site header"]
fields: ["frontend-ui"]
topics: ["layout", "page-structure"]
level: beginner
short_definition: "The block at the top of a page or section that holds a logo, title or navigation."
example_prompt: "Add a <header> to the top of Layout.tsx with the logo on the left and the main nav on the right. Use the <header> element, not a div, and keep it 64px tall."
vague_phrases:
  - "the top part of the page"
  - "the bar with the logo and menu"
ai_mistake: "An AI may build the header from a plain div, so screen readers and search engines do not see it as the page header."
related: ["sticky-position", "fixed-position", "navigation-drawer"]
sources:
  - title: "MDN: <header>"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/header"
    supports: "The header element represents introductory content, typically a group of introductory or navigational aids such as headings, a logo or a search form."
status: reviewed
updated: 2026-12-15
---

## Explanation
A header is like the title strip at the top of a letter: the sender's name and logo, and maybe a few links. On a page it is the first block, often the same on every page. A section or an article can have its own header too.

## Why it exists
Visitors need a stable place to see where they are and how to move around. Putting the same introduction and navigation at the top gives them one. A semantic `<header>` also tells tools what the block is, so a div does not need a label.

## Where the name comes from
The word borrows the older meaning of a header in documents: a line at the top of a page. HTML adopted `<header>` as an element name. MDN describes its role but not the history of the name.

## When prompting AI
Say what goes in it, how tall it is, and whether it stays on screen when scrolling (sticky or fixed). Ask for the `<header>` element and a `<nav>` inside it.
