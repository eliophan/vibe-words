---
term: "above the fold"
slug: above-the-fold
aliases: ["above-the-fold"]
fields: ["frontend-ui", "ai-writing-marketing"]
topics: ["layout", "conversion", "visual-hierarchy"]
level: beginner
short_definition: "The portion of a web page visible immediately on load inside the initial viewport before the user scrolls."
example_prompt: "Keep the headline, one-sentence value proposition, primary CTA button, and product screenshot above the fold on both 1440x900 desktop and 390x844 mobile viewports in src/pages/HomePage.tsx."
vague_phrases:
  - "the part of the page you see right away without scrolling"
  - "fit the headline and signup button on the first screen"
  - "everything visible before you scroll down"
ai_mistake: "An AI adds huge vertical padding, oversized hero logos, or tall announcement banners that push the main headline and call to action off the initial screen."
related: ["landing-page", "call-to-action", "value-proposition", "information-hierarchy"]
sources:
  - title: "Wikipedia: Above the fold"
    url: "https://en.wikipedia.org/wiki/Above_the_fold"
    supports: "explains the term's origin in the upper half of a folded newspaper front page and its use in web development for the part of a page visible without scrolling"
  - title: "Nielsen Norman Group: Scrolling and Attention"
    url: "https://www.nngroup.com/articles/scrolling-and-attention/"
    supports: "eyetracking data showing users scroll but still spend the largest share of viewing time (about 57%) above the fold"
status: reviewed
updated: 2026-12-15
---

## Explanation
Above the fold means everything a visitor sees on a web page right when it opens, before scrolling down. Even though people do scroll on modern sites, that opening screen still gets the most attention and decides whether a visitor stays or leaves. Think of the top half of a folded newspaper sitting on a newsstand: the headline and lead photo there have to earn the reader's interest before they ever pick it up.

## Why it exists
Visitors judge a page in seconds. If the initial viewport is filled with empty decorative space or vague banners, people cannot immediately tell what the product does or what action to take next, and many bounce before scrolling.

## Where the name comes from
Wikipedia explains that newspapers are often displayed folded, so only the upper half of the front page is visible. Stories placed above that crease are the ones passers-by see. Wikipedia also notes that web development uses the phrase for the part of a page visible without scrolling.

## When prompting AI
Name the exact elements that must fit above the fold (usually the headline, subheadline, primary CTA, and key visual) and specify target viewport heights like `1440x900` and `390x844`. Remind the AI to leave a visual cue that more content continues below so the page does not look like a dead end.
