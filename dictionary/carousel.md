---
term: "carousel"
slug: carousel
aliases: ["image carousel", "slider"]
fields: ["frontend-ui"]
topics: ["components", "navigation", "usability"]
level: beginner
short_definition: "A UI component that cycles through multiple images or cards inside one shared frame using next/previous controls or horizontal swiping."
example_prompt: "Build a product photo carousel in src/components/GalleryCarousel.tsx with previous/next buttons, slide indicator dots, touch swipe support, keyboard arrows, and no auto-advance."
vague_phrases:
  - "a horizontal image slideshow you can swipe through"
  - "cards that slide left and right with arrows and dots"
  - "rotating banner of featured items"
ai_mistake: "An AI turns on fast auto-rotation without pause controls, hides the next/previous arrows on mobile, or shifts page layout when slides have different heights."
related: ["layout-shift", "touch-target", "above-the-fold"]
sources:
  - title: "Nielsen Norman Group: Carousel Usability: Effective UI for Content Overload"
    url: "https://www.nngroup.com/articles/designing-effective-carousels/"
    supports: "explains that carousels let multiple pieces of content occupy a single space, notes that users often scroll past them and miss later frames, and stresses clear navigation controls"
status: reviewed
updated: 2026-12-15
---

## Explanation
A carousel displays a sequence of slides—such as product photos, testimonials, or featured cards—inside one container, letting the user step through them with arrows, dots, or horizontal swipes. It works like a physical revolving slide tray or a merry-go-round: items take turns passing through the same viewing window. Because later slides are hidden until the user interacts, the most important content should always sit on slide one or outside the carousel entirely.

## Why it exists
Product galleries and landing pages often have more visual items than can fit side by side on a single screen without creating a very tall page. Putting them in a horizontal track keeps the vertical layout compact while still making extra items reachable.

## Where the name comes from
In everyday English, a carousel is a merry-go-round that brings each seat past the same spot in turn. The UI name appears to borrow that image. Nielsen Norman Group uses the term for the UI pattern, but the cited article does not document who first used it for web interfaces.

## When prompting AI
Tell the AI whether to disable auto-play (usually best for usability), include visible previous/next buttons and dot indicators, support touch swipe and keyboard arrows, and lock a consistent aspect ratio so slides never cause layout shift.
