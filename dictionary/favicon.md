---
term: "favicon"
slug: favicon
aliases: ["favorite icon", "shortcut icon"]
fields: ["frontend-ui"]
topics: ["branding", "browser", "html"]
level: beginner
short_definition: "The tiny website symbol displayed in browser tabs, bookmark lists, and shortcut menus."
example_prompt: "Add a crisp SVG favicon and a 32x32 PNG fallback to public/ and link both in index.html so the brand mark appears clearly in light and dark browser tabs."
vague_phrases:
  - "the tiny logo on the browser tab"
  - "the small website icon in bookmarks"
  - "replace the default globe icon in the tab bar"
ai_mistake: "An AI leaves the framework's default favicon in place or links a huge uncropped hero image that turns into an unreadable blur at 16x16 pixels."
related: ["icon", "landing-page", "seo"]
sources:
  - title: "MDN Glossary: Favicon"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Favicon"
    supports: "defines favicon ('favorite icon') as a tiny website icon shown in browser tabs and bookmarks, commonly 16x16 pixels, to aid recognition and brand consistency"
status: draft
updated: 2026-12-15
---

## Explanation
A favicon is the tiny square graphic that represents a website in browser tabs, bookmark bars, and history lists. Because people often keep twenty tabs open at once, the favicon acts like a colored spine on a book so you can spot the right tab without reading its title. It is usually rendered at 16x16 or 32x32 pixels, so simple, high-contrast shapes read best.

## Why it exists
When many tabs are open, page titles shrink to a few letters or disappear completely. A distinct small mark gives users an instant visual anchor to return to the right site and confirms they are on the expected domain.

## Where the name comes from
MDN notes that "favicon" is short for "favorite icon," from the icon displayed beside saved favorites and bookmarks in web browsers. The cited glossary entry does not document who first coined the contraction or the exact year.

## When prompting AI
Ask for an SVG favicon (which scales sharply on high-DPI screens) plus a PNG or ICO fallback and an Apple touch icon if needed, wired with `<link rel="icon">` in `<head>`. Tell the AI to keep the graphic simple enough to stay readable at 16x16 pixels.
