---
term: meta description
slug: meta-description
aliases: [meta description tag, search snippet description]
fields: [ai-writing-marketing, frontend-ui]
topics: [seo, html, copywriting]
level: beginner
short_definition: A short HTML tag summarizing a web page's content that search engines may display under the page title in search results.
example_prompt: "Add a unique meta description in the <head> of every page in src/pages/pricing.astro and src/pages/features.astro. Keep each between 120 and 155 characters, accurately summarize the page, and include a clear reason to click without keyword stuffing."
vague_phrases:
  - write the preview text that shows up under my link on Google
  - add the short summary tag in the HTML head
  - fix the search result description
ai_mistake: When generating pages, an AI either omits `<meta name="description">` completely or copies the same generic site tagline onto every route, making search results look identical.
related: [seo, landing-page, value-proposition, call-to-action]
english_example: "Writing a clear meta description for each documentation page raised clicks from search results."
sources:
  - title: "Google Search Central: Control your snippets in search results"
    url: "https://developers.google.com/search/docs/appearance/snippet?hl=en"
    supports: "Google may use <meta name=\"description\"> for the search snippet when it describes the page better than on-page text; best practices for unique, accurate page summaries"
  - title: "MDN Web Docs: <meta name> HTML attribute"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name"
    supports: "HTML specification for <meta name=\"description\"> as document-level metadata giving a short, accurate summary of the page"
status: reviewed
updated: 2026-12-15
---

## Explanation
A meta description is a hidden HTML tag inside a page's `<head>` that gives a one- or two-sentence summary of what the page is about.
Search engines like Google sometimes show this summary as the preview snippet beneath your page title in search results, though they may instead pull text directly from the page if it matches the search query better.
Think of the short blurb on the back cover of a book: it does not change what is inside, but it helps someone decide whether to pick it up.

## Why it exists
On a search results page, a visitor sees ten blue links and only a few lines of preview text to judge which page actually answers their question.
If a page has no summary—or uses the same boilerplate summary on every URL—search engines may show awkward fragments like navigation text or cookie banners, and searchers scroll past.
A unique, accurate summary acts like a clear pitch for each page.

## Where the name comes from
The name comes directly from the HTML element `<meta name="description" content="...">`.
"Meta" is short for metadata (data describing the document itself, rather than visible body text), and "description" is the standard HTML metadata name for a page summary.

## Example
```html
<meta
  name="description"
  content="Compare our Free, Pro, and Team plans. Start a 14-day free trial with no credit card required."
/>
```

## When prompting AI
Ask the AI to generate a unique meta description for every page or template—never one shared string across the whole site.
Give a length target (around 120 to 155 characters so it rarely truncates awkwardly) and tell the AI to summarize the actual page honestly instead of listing comma-separated keywords.
