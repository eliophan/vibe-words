---
term: "UTM parameters"
slug: utm-parameters
aliases: ["UTM tags", "campaign tracking parameters", "utm_source"]
fields: [ai-writing-marketing, ai-data-analysis]
topics: [analytics, growth, attribution]
level: beginner
short_definition: "Standardized query parameters (`utm_source`, `utm_medium`, `utm_campaign`) appended to URLs so analytics tools attribute visits and signups to exact marketing channels."
example_prompt: "Preserve incoming UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`) in a first-party cookie on first landing and attach them to the user signup record so we can measure conversion by campaign."
vague_phrases:
  - "all our traffic shows up as 'Direct' in analytics so I cannot tell which X post or newsletter drove signups"
  - "tag shared links with query parameters to track which campaign brought each user"
  - "persist marketing attribution query strings across multi-page signups"
ai_mistake: "An AI reads UTM parameters only on the `/signup` URL—losing attribution whenever a user lands on the homepage, clicks Pricing, and then signs up."
related: [marketing-funnel, cohort-analysis, canonical-url]
sources:
  - title: "Wikipedia — UTM parameters"
    url: "https://en.wikipedia.org/wiki/UTM_parameters"
    supports: "Urchin Tracking Module (UTM) parameters append source, medium, and campaign tags to URLs so analytics platforms track online marketing attribution."
updated: 2026-12-16
---

## Explanation
UTM parameters are standard query tags appended to any shared link—like `?utm_source=x&utm_medium=social&utm_campaign=launch_v2`—telling your analytics tool exactly where a visitor came from (`utm_source`), what channel type it was (`utm_medium`), and which specific post or ad sent them (`utm_campaign`). Think of printing a tiny store-branch code on the corner of every flyer so you know which street corner actually brought customers through the door.

## Why it exists
Clicks from mobile apps, newsletters, Slack, and private DMs frequently strip the HTTP `Referer` header and get dumped into opaque "Direct" traffic. Consistent UTM tags restore clean channel attribution.

## Where the name comes from
UTM stands for *Urchin Tracking Module*, introduced by Urchin Software (the predecessor to Google Analytics).

## When prompting AI
Standardize lowercase naming conventions (`utm_source`, `utm_medium`, `utm_campaign`), capture UTMs on the **first landing page** into a cookie or session storage so multi-page navigation preserves attribution through signup, and strip UTMs from `<link rel="canonical">` tags so search engines do not index duplicate URLs.
