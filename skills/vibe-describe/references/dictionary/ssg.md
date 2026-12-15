---
term: "SSG"
slug: ssg
aliases: ["static site generation"]
fields: [frontend-ui, deploy-ops, vibe-coding]
topics: [rendering, build, performance]
level: intermediate
short_definition: "Compiling templates and content files into finished static HTML pages at build time before anyone visits the site."
example_prompt: "Switch src/pages/docs/[slug].astro to SSG at build time so all Markdown pages ship as plain HTML files through our CDN."
vague_phrases:
  - "pre-build all HTML pages ahead of time"
  - "compile Markdown docs into plain HTML files"
  - "serve the site without running a live backend server"
ai_mistake: "An AI wires a constantly changing user dashboard or live search page as SSG, baking stale data into build output until the next deploy."
related: [cdn, latency, hydration]
confused_with:
  - slug: ssr
    difference: "SSG builds fixed HTML files ahead of time during deployment; SSR generates HTML on a server on each incoming request."
sources:
  - title: "Wikipedia: Static site generator"
    url: "https://en.wikipedia.org/wiki/Static_site_generator"
    supports: "Software engines that convert text files (like Markdown or JSON) and templates into static HTML pages that do not change per request, simplifying backends, allowing CDN distribution, and shrinking attack surface."
  - title: "Astro Docs: On-demand rendering"
    url: "https://docs.astro.build/en/guides/on-demand-rendering/"
    supports: "Pages can be prerendered at build time as static pages by default, in contrast to on-demand server rendering per request."
updated: 2026-12-16
---

## Explanation
SSG takes your templates and content files—like Markdown articles or JSON data—and produces finished `.html` files once during the build step. Think of printing a batch of books in a factory and stocking them in local bookstores, rather than handwriting each copy when a customer walks up to the counter. Because every visitor receives the same prebuilt file, a CDN can serve pages close to users quickly without executing application code per request.

## Why it exists
Many pages—such as documentation, blogs, and product pages—rarely change between visitors. Recomputing identical HTML from a database on every page load wastes server capacity and expands the exposed backend attack surface. Generating those pages once at build time makes hosting simpler, faster, and harder to compromise.

## Where the name comes from
SSG stands for static site generation (or static site generator): generating fixed, prebuilt web pages rather than building pages dynamically per request.

## When prompting AI
Clarify which routes are static at build time versus rendered on demand, especially if a site mixes public docs with logged-in views. Ask how content updates trigger a rebuild and make sure no private data is embedded in build-time props.
