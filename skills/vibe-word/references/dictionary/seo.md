---
term: SEO
slug: seo
aliases: [search engine optimization, search engine optimisation]
fields: [ai-writing-marketing, frontend-ui]
topics: [seo, search, content-strategy]
level: beginner
short_definition: Improving a site's content, HTML structure, and links so search engines can understand it and show it in unpaid search results.
example_prompt: "Audit src/pages/blog/[slug].astro for basic SEO: ensure each post has one unique <title>, one <h1> matching the topic, a unique meta description, descriptive alt text on images, clean canonical URLs, and internal links to related guides."
vague_phrases:
  - make my site show up on Google
  - help people find this page when they search
  - optimize the page for search results
ai_mistake: Asked to "add SEO" without specifics, an AI often stuffs awkward repeated keywords into headings and paragraphs, hurting readability instead of fixing real HTML titles, links, and content clarity.
related: [meta-description, content-brief, readability, landing-page]
english_example: "Fixing duplicate page titles and broken internal links improved our organic SEO traffic within a month."
sources:
  - title: "Google Search Central: SEO Starter Guide"
    url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=en"
    supports: "definition of SEO as helping search engines crawl, index, and understand content and helping users decide whether to visit from search results"
  - title: "Wikipedia: Search engine optimization"
    url: "https://en.wikipedia.org/wiki/Search_engine_optimization"
    supports: "focus on unpaid (organic) search results; Danny Sullivan's 2004 account that the phrase came into use in 1997 and Bruce Clay helped popularize it"
status: reviewed
updated: 2026-12-15
---

## Explanation
SEO (search engine optimization) is the practice of organizing your site's pages, headings, HTML metadata, and links so search engines can find, understand, and recommend your content in unpaid search results.
It is both technical (clean URLs, crawlable HTML, fast loading) and editorial (answering the exact questions people search for in clear language).
Think of labeling a library's shelves and book spines clearly so a librarian can instantly hand a visitor the right book.

## Why it exists
Search engines use automated crawlers to read billions of pages and decide which ones best answer a person's query.
If a page hides its topic behind vague headings, broken links, or client-side markup that crawlers struggle to index, even useful content stays invisible.
Good SEO makes the page's topic and structure unmistakable to both crawlers and human searchers.

## Where the name comes from
"SEO" stands for "search engine optimization"—literally tuning a website for search engines.
According to a 2004 article by industry analyst Danny Sullivan cited by Wikipedia, the phrase came into use in 1997, with practitioner Bruce Clay among the first to popularize it.

## Example
A page titled "Home" with a URL `/p?id=42` gives search engines almost no signal.
Renaming it to `/guides/invoice-template-freelancers` with a matching `<title>`, clear `<h1>`, and helpful answers gives both crawlers and readers a clear match.

## When prompting AI
Ask for specific SEO fundamentals—unique `<title>` tags, semantic headings (`<h1>` to `<h3>`), descriptive URLs, `meta description`, `sitemap.xml`, and answering real user questions—rather than "add keywords everywhere".
Tell the AI to write for humans first and never repeat a keyword unnaturally.
