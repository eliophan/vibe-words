---
term: "footer"
slug: footer
aliases: ["page footer"]
fields: ["frontend-ui"]
topics: ["html", "layout", "navigation"]
level: beginner
short_definition: "The bottom section of a page or container that holds secondary links, legal notices, contact details, or author metadata."
example_prompt: "Add a semantic <footer> in src/components/SiteFooter.tsx with three link columns (Product, Company, Legal), a copyright line, and a responsive layout that stacks cleanly on mobile."
vague_phrases:
  - "the bottom strip of the website with links and copyright"
  - "the bar at the very end of the page"
  - "put contact info and privacy policy at the bottom"
ai_mistake: "An AI uses a plain <div> instead of a semantic <footer> or floats the footer mid-screen on short pages instead of pinning it cleanly to the bottom of the viewport."
related: ["breadcrumb", "landing-page", "information-hierarchy"]
sources:
  - title: "MDN: <footer> HTML footer element"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/footer"
    supports: "defines the <footer> HTML element as representing a footer for its nearest section or document, typically holding author info, copyright data, or related links"
status: draft
updated: 2026-12-15
---

## Explanation
A footer is the closing band at the bottom of a web page—or at the bottom of a self-contained section like an article or card. On a full page, it typically holds secondary navigation links (Pricing, Docs, Privacy, Contact), social links, and a copyright notice. Think of the bottom margin of a book page where the page number and footnote sit out of the way of the main text.

## Why it exists
Top navigation bars have very little room and must stay focused on primary tasks, yet users still expect a predictable place to find legal pages, support links, and site-wide links when they reach the end of a page.

## Where the name comes from
"Footer" comes from print typography and page layout, referring to the "foot" (bottom) of a page. MDN documents the HTML `<footer>` element; the cited reference page does not document the print origin.

## When prompting AI
Ask for a semantic `<footer>` landmark, list the exact link groups to include, and specify `min-h-screen flex flex-col` (or grid) on the page shell so the footer stays pushed to the bottom even on short pages with little content.
