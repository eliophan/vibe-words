---
term: "canonical URL"
slug: canonical-url
aliases: ["rel=canonical", "canonical tag", "duplicate URL consolidation"]
fields: [ai-writing-marketing, frontend-ui]
topics: [seo, html, metadata]
level: beginner
short_definition: "An HTML `<link rel=\"canonical\">` tag telling search engines which single preferred URL represents a page when query strings, trailing slashes, or duplicates exist."
example_prompt: "Render an absolute `<link rel=\"canonical\" href=\"https://example.com/blog/slug\" />` in every page `<head>`, stripping UTM query strings and normalizing trailing slashes so search engines never split ranking across duplicate URLs."
vague_phrases:
  - "Google is indexing both `?utm_source=x` and trailing-slash copies of the same page as duplicates"
  - "tell search engines which main URL should get all the SEO credit for a page"
  - "prevent query parameters and print views from splitting search rankings"
ai_mistake: "An AI dynamically echoes `location.href` (including `?utm_source=...` or filter params) straight into `rel=\"canonical\"`, defeating canonical consolidation completely."
related: [seo, utm-parameters, open-graph, structured-data]
sources:
  - title: "Google Search Central — Consolidate duplicate URLs"
    url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"
    supports: "The rel=\"canonical\" link tag signals the preferred authoritative URL to search engines when duplicate or parameterized URLs serve the same content."
  - title: "MDN Web Docs — HTML rel attribute (canonical)"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel"
    supports: "The HTML rel=\"canonical\" attribute declares the preferred URL for the current document."
updated: 2026-12-16
---

## Explanation
A canonical URL (`<link rel="canonical" href="https://...">`) declares the one authoritative address for a page whenever multiple URLs serve the exact same content—such as `http` vs `https`, `www` vs bare domain, `/page` vs `/page/`, or `?utm_source=newsletter`. Search engines consolidate backlinks and ranking signals onto that single canonical address instead of splitting them across duplicates. Think of stamping "Official Original" on one master copy of a contract when five photocopies are circulating.

## Why it exists
Modern sites generate dozens of accidental URL variations through tracking tags, sort parameters, and pagination. Without a clean canonical tag, crawlers waste budget and split search authority across identical pages.

## Where the name comes from
From *canon* (the accepted, authoritative version among variants).

## When prompting AI
Always emit a full absolute `https://` URL with tracking/sort query parameters stripped, match your `sitemap.xml` URLs verbatim, and make every unique page self-canonical rather than pointing all blog posts to the homepage.
