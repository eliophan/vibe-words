---
term: "structured data"
slug: structured-data
aliases: ["JSON-LD", "Schema.org markup", "rich snippets"]
fields: [ai-writing-marketing, frontend-ui]
topics: [seo, html, metadata]
level: intermediate
short_definition: "Machine-readable Schema.org metadata (usually JSON-LD) embedded in HTML `<head>` so search engines understand entities—like products, FAQs, articles, or recipes—and display rich results."
example_prompt: "Inject valid JSON-LD structured data (`@type: SoftwareApplication` and `FAQPage`) into the landing page `<head>`, matching only visible on-page text and validating cleanly against Schema.org."
vague_phrases:
  - "show star ratings, prices, breadcrumbs, or FAQ dropdowns directly inside Google search results"
  - "embed machine-readable JSON-LD Schema.org metadata in a web page for search engines"
  - "help Google and AI crawlers parse exact product prices, authors, and publish dates"
ai_mistake: "An AI marks up hidden or fake ratings in JSON-LD that do not exist visibly on the page, violating Google's structured data guidelines."
related: [seo, canonical-url, open-graph]
sources:
  - title: "Google Search Central — Intro to Structured Data"
    url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
    supports: "Structured data (commonly JSON-LD) gives search engines explicit machine-readable context about page entities to enable rich search results."
updated: 2026-12-16
---

## Explanation
Structured data embeds a small `<script type="application/ld+json">` block using standard Schema.org types (`Article`, `Product`, `SoftwareApplication`, `BreadcrumbList`, `FAQPage`) directly inside your HTML. Instead of guessing what a number on the page means, search engines and crawlers read exact fields—author, publish date, price, rating, or breadcrumbs—unlocking rich search results. Think of attaching a standardized shipping barcode to a package so scanners read weight and destination instantly without deciphering handwriting.

## Why it exists
Raw HTML tells browsers how to display text, not whether "$29" is a product price, a shipping fee, or a random example. JSON-LD bridges that semantic gap cleanly without altering visible layout.

## Where the name comes from
*Structured* (explicit typed key-value fields following a schema) *data* embedded alongside unstructured page prose.

## When prompting AI
Ask for JSON-LD format (preferred over inline Microdata/RDFa), specify the exact Schema.org `@type`, and ensure every field in JSON-LD strictly matches visible text on the page.
