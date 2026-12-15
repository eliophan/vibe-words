---
term: "semantic HTML"
slug: semantic-html
aliases: ["semantic markup"]
fields: [frontend-ui, vibe-coding]
topics: [html, accessibility]
level: beginner
short_definition: "Using meaningful tags like header, main, button, and headings for what content means rather than just how it looks."
example_prompt: "Refactor src/components/NavCard.tsx to use semantic HTML—replace clickable divs with a native button, nav, and proper heading hierarchy."
vague_phrases:
  - "use real tags like button and nav instead of divs everywhere"
  - "structure the page so screen readers and search engines understand it"
  - "avoid clickable div soup"
ai_mistake: "An AI attaches onClick handlers to div or span elements, silently losing keyboard focus, Enter/Space activation, and screen-reader roles."
related: [aria, accessibility, dom, focus-state]
sources:
  - title: "MDN Web Docs: Semantics"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Semantics"
    supports: "Semantics in HTML describes the purpose or role of an element (for example h1 as a top-level heading) rather than only its visual look."
  - title: "MDN Web Docs: ARIA"
    url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA"
    supports: "Developers should prefer native semantic HTML elements over ARIA when available because native elements carry built-in keyboard accessibility, roles, and states."
updated: 2026-12-16
---

## Explanation
Semantic HTML means picking HTML tags—such as `<header>`, `<nav>`, `<main>`, `<button>`, and `<h1>` through `<h6>`—that accurately describe each piece of content's role on the page, instead of wrapping everything in generic `<div>` and `<span>` elements. Think of labeling kitchen jars with "salt", "sugar", and "flour" instead of pouring everything into plain unmarked tubs: anyone (and any tool) immediately knows what each container is for. Native elements also come with built-in keyboard support, focus order, and meaning for assistive technology.

## Why it exists
Visual styling alone tells a sighted user what looks like a heading or a button, while leaving screen readers, keyboard-only users, and automated parsers guessing. Rebuilding keyboard focus, key presses, and state announcements by hand on generic `<div>` tags is error-prone and easy to forget. Encoding intent directly in the markup lets the browser supply standard behavior automatically.

## Where the name comes from
"Semantic" comes from the study of meaning—choosing elements for the meaning and role they carry—paired with HTML, the web's HyperText Markup Language.

## When prompting AI
Ask the AI to use native landmarks (`header`, `nav`, `main`, `footer`), ordered headings (`h1`–`h3` without skipping levels), `<a href>` for navigation, and `<button>` for actions, styled with CSS rather than clickable `<div>` elements.
