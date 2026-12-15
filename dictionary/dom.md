---
term: "DOM"
slug: dom
aliases: ["Document Object Model"]
fields: [frontend-ui, vibe-coding]
topics: [browser, html, javascript]
level: beginner
short_definition: "An in-memory tree representation of a web page that lets JavaScript inspect and modify its structure, style, and content."
example_prompt: "Update src/modal.ts so it queries the DOM once on mount, attaches a single click listener, and cleans up the node on close."
vague_phrases:
  - "the HTML tree in browser memory"
  - "the live page objects that JavaScript edits"
  - "updating elements directly on the screen"
ai_mistake: "An AI mutates live page nodes directly while a UI framework manages its own virtual tree, causing stale values or overwritten elements."
related: [semantic-html, csr, hydration, layout-shift]
sources:
  - title: "MDN Web Docs: Document Object Model (DOM)"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model"
    supports: "Represents HTML, SVG, or XML documents in memory as a logical tree of node objects; methods let scripts change structure, style, and content and attach event handlers."
updated: 2026-12-16
---

## Explanation
When a browser loads an HTML file, it turns the tags into a live tree of objects in memory called the DOM. Think of the HTML file as an architectural blueprint and the DOM as the actual building you walk through, redecorate, or rewire while people are inside. JavaScript uses DOM methods to read text, change styles, add or remove nodes, and attach click or keyboard handlers.

## Why it exists
An HTML document on disk is just static text, which cannot respond when a user clicks a button or submits a form. Programs need a shared, structured way to inspect and update what is currently on screen without reloading the entire page. Representing the document as a tree of nodes lets scripts target any branch reliably.

## Where the name comes from
DOM stands for Document Object Model. It models a web document as a tree of programmable objects in memory.

## When prompting AI
State whether you want plain DOM APIs (`document.querySelector`, `addEventListener`) or framework-managed rendering, and specify cleanup on unmount so listeners do not leak. Ask the AI to batch measurements and writes when animating so the browser does not recalculate layout repeatedly.
