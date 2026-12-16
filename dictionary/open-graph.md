---
term: "Open Graph"
slug: open-graph
aliases: ["OG tags", "og:image", "social share card"]
fields: [ai-writing-marketing, frontend-ui]
topics: [seo, html, social]
level: beginner
short_definition: "HTML `<meta property=\"og:*\">` tags controlling the title, description, and preview image displayed whenever a link is shared on X, Slack, Discord, or LinkedIn."
example_prompt: "Add Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`) plus `twitter:card=summary_large_image` to every article route using absolute 1200x630 HTTPS image URLs."
vague_phrases:
  - "sharing my website link on X, Slack, or Discord shows a blank plain URL with no preview image"
  - "the HTML meta tags that control link preview cards in chat apps and social feeds"
  - "why is my social share card image broken or showing the wrong page title"
ai_mistake: "An AI writes a relative path like `/og.png` instead of a full `https://` URL in `og:image`, causing X, Slack, and LinkedIn crawlers to drop the preview image."
related: [canonical-url, structured-data, seo]
sources:
  - title: "The Open Graph protocol"
    url: "https://ogp.me/"
    supports: "The Open Graph protocol defines og:title, og:type, og:image, and og:url meta tags so web pages render as rich preview cards across social graphs."
updated: 2026-12-16
---

## Explanation
Open Graph (`og:*`) meta tags sit in a page's HTML `<head>` and tell link crawlers—X, LinkedIn, Slack, Discord, iMessage—exactly what title, short summary, and 1200×630 banner image to display when anyone pastes your URL. Without them, shared links show up as bare text or grab a random crooked icon from the page. Think of designing the front cover of a book so it looks sharp on every shelf instead of shipping in plain brown paper.

## Why it exists
Most readers decide whether to click a shared link in half a second based on its preview card. Clean, page-specific Open Graph tags make every share look intentional and dramatically lift click-through rates.

## Where the name comes from
Introduced by Facebook in 2010 to turn external web pages into structured objects inside its "Open Graph."

## When prompting AI
Require full absolute `https://` URLs for `og:image` and `og:url`, specify `1200x630` PNG/JPEG images (avoid SVG, which most social crawlers ignore), and pair with `twitter:card` (`summary` or `summary_large_image`).
